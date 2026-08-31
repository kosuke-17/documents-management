import { useEffect, useMemo, useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { parseDocumentId } from "@specificationvault/domain";
import { OnboardingProvider } from "@specificationvault/onboarding";
import { documentsById, projects, specifications as initialSpecifications } from "./loader";
import { useIsMobile } from "./hooks/useIsMobile";
import { usePersistedState } from "./hooks/usePersistedState";
import { SPECIFICATION_TOUR_KEY, specificationTourSteps } from "./onboarding";
import type { ProjectId, Specification } from "./types";
import { c, panelStyle, shellStyle } from "./ui/glass";
import { FirstView, SpecificationDetail, SpecificationList } from "./features/specification";
import type { Tab } from "./features/specification";

const projectList = Object.values(projects);

export function SpecificationApp() {
  const navigate = useNavigate();
  // documentId 起点のルーティング。/specification/:projectKey/:sequence と
  // 同 /flow を扱う。URL の 2 セグメントを連結したものが documentId そのもの
  // （例 /specification/TAMUSITE/1 → "TAMUSITE-1"）なので、変換は単純な連結・分割で済む。
  const match = useMatch("/specification/:projectKey/:sequence/*");
  const routeProjectKey = match?.params.projectKey ?? null;
  const routeSequence = match?.params.sequence ?? null;
  const routeDocumentId =
    routeProjectKey && routeSequence ? `${routeProjectKey}-${routeSequence}` : null;
  const routeTab = match?.params["*"];
  const activeTab: Tab =
    routeTab === "flow" || routeTab === "gherkin" || routeTab === "testcase" || routeTab === "aidlc"
      ? routeTab
      : "content";

  // 既定は読み込まれた最初のプロジェクト。特定 id を直書きすると、その
  // プロジェクトが未同梱の環境（公開リポジトリのデモ等）で参照エラーになる。
  // 選択中プロジェクトはユーザー設定として localStorage に保存する。
  const fallbackProjectId = projectList[0]?.id ?? "aurora";
  const [storedProjectId, setActiveProjectId] = usePersistedState<ProjectId>(
    "specification-vault:activeProjectId",
    fallbackProjectId,
  );
  // 保存済み id が現環境に存在しない場合はフォールバックする。
  const activeProjectId = projects[storedProjectId] ? storedProjectId : fallbackProjectId;

  const [specifications, setSpecifications] = useState<Specification[]>(initialSpecifications);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const project = projects[activeProjectId];
  const selectedSpecification =
    specifications.find((specification) => specification.documentId === routeDocumentId) ?? null;

  // 不正な documentId への直リンクはトップへ戻す。
  useEffect(() => {
    if (routeDocumentId && !selectedSpecification) void navigate("/", { replace: true });
  }, [routeDocumentId, selectedSpecification, navigate]);

  // 別プロジェクトの Specification に直リンクされたら、そのプロジェクトへ自動で切り替える。
  useEffect(() => {
    if (selectedSpecification && selectedSpecification.projectId !== activeProjectId) {
      setActiveProjectId(selectedSpecification.projectId);
    }
  }, [selectedSpecification, activeProjectId, setActiveProjectId]);

  const projectSpecifications = specifications.filter(
    (specification) => specification.projectId === activeProjectId,
  );
  const tags = useMemo(
    () => [...new Set(projectSpecifications.flatMap((specification) => specification.tags))],
    [projectSpecifications],
  );
  const filteredSpecifications = useMemo(() => {
    return projectSpecifications.filter((specification) => {
      const query = search.trim().replace(/^#/, "").toLowerCase();
      const matchesSearch =
        !query ||
        specification.title.toLowerCase().includes(query) ||
        specification.category.toLowerCase().includes(query) ||
        specification.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchesTag = !activeTag || specification.tags.includes(activeTag);
      return matchesSearch && matchesTag;
    });
  }, [projectSpecifications, search, activeTag]);

  const switchProject = (id: ProjectId) => {
    setActiveProjectId(id);
    setSearch("");
    setActiveTag(null);
    void navigate("/");
  };

  // documentId から URL パスを生成する。最後のハイフンで分割するため、
  // projectKey 自体がハイフンを含んでも（OKAMU-AGENT-1）安全に扱える。
  const specificationPath = (specification: Specification) => {
    const parsed = parseDocumentId(specification.documentId);
    return parsed ? `/specification/${parsed.projectKey}/${parsed.sequence}` : "/";
  };

  const selectSpecification = (documentId: string) => {
    const specification = specifications.find((s) => s.documentId === documentId);
    if (specification) void navigate(specificationPath(specification));
  };

  const setActiveTab = (tab: Tab) => {
    if (!routeProjectKey || !routeSequence) return;
    const base = `/specification/${routeProjectKey}/${routeSequence}`;
    void navigate(tab === "content" ? base : `${base}/${tab}`);
  };

  const updateSpecification = (updated: Specification) => {
    setSpecifications((current) =>
      current.map((specification) =>
        specification.documentId === updated.documentId ? updated : specification,
      ),
    );
  };

  const list = (
    <SpecificationList
      projects={projectList}
      activeProjectId={activeProjectId}
      onProject={switchProject}
      search={search}
      onSearch={setSearch}
      specifications={filteredSpecifications}
      selectedSpecificationId={routeDocumentId}
      onSelect={selectSpecification}
      isMobile={isMobile}
    />
  );

  const emptyState = (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
      }}
    >
      <div style={{ fontSize: 15, color: c.ink, fontWeight: 600 }}>{project?.name}</div>
      <div style={{ fontSize: 13, color: c.dim }}>仕様書を選択してください</div>
    </div>
  );

  const detailContent = (onBack?: () => void) =>
    selectedSpecification ? (
      <SpecificationDetail
        specification={selectedSpecification}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateSpecification={updateSpecification}
        onBack={onBack}
        isMobile={isMobile}
        document={documentsById[selectedSpecification.documentId]}
      />
    ) : isMobile || !project ? (
      emptyState
    ) : (
      <FirstView
        project={project}
        search={search}
        setSearch={setSearch}
        tags={tags}
        activeTag={activeTag}
        setActiveTag={setActiveTag}
        filteredCount={filteredSpecifications.length}
      />
    );

  const shell = isMobile ? (
    <div style={shellStyle(true)}>
      {selectedSpecification ? (
        <div style={panelStyle}>{detailContent(() => void navigate("/"))}</div>
      ) : (
        list
      )}
    </div>
  ) : (
    <div style={shellStyle(false)}>
      {list}
      <div style={panelStyle}>{detailContent()}</div>
    </div>
  );

  return (
    <OnboardingProvider steps={specificationTourSteps} storageKey={SPECIFICATION_TOUR_KEY}>
      {shell}
    </OnboardingProvider>
  );
}
