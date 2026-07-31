import { useEffect, useMemo, useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { parseDocumentId } from "@specvault/domain";
import { OnboardingProvider } from "@specvault/onboarding";
import { projects, specs as initialSpecs } from "./loader";
import { useIsMobile } from "./hooks/useIsMobile";
import { usePersistedState } from "./hooks/usePersistedState";
import { DOCS_TOUR_KEY, docsTourSteps } from "./onboarding";
import type { ProjectId, Spec } from "./types";
import { c, panelStyle, shellStyle } from "./ui/glass";
import { FirstView, SpecDetail, SpecList } from "./features/spec";
import type { Tab } from "./features/spec";

const projectList = Object.values(projects);

export function App() {
  const navigate = useNavigate();
  // documentId 起点のルーティング。/specification/:projectKey/:sequence と
  // 同 /flow を扱う。URL の 2 セグメントを連結したものが documentId そのもの
  // （例 /specification/TAMUSITE/1 → "TAMUSITE-1"）なので、変換は単純な連結・分割で済む。
  const match = useMatch("/specification/:projectKey/:sequence/*");
  const routeProjectKey = match?.params.projectKey ?? null;
  const routeSequence = match?.params.sequence ?? null;
  const routeDocumentId =
    routeProjectKey && routeSequence ? `${routeProjectKey}-${routeSequence}` : null;
  const activeTab: Tab = match?.params["*"] === "flow" ? "flow" : "content";

  // 既定は読み込まれた最初のプロジェクト。特定 id を直書きすると、その
  // プロジェクトが未同梱の環境（公開リポジトリのデモ等）で参照エラーになる。
  // 選択中プロジェクトはユーザー設定として localStorage に保存する。
  const fallbackProjectId = projectList[0]?.id ?? "aurora";
  const [storedProjectId, setActiveProjectId] = usePersistedState<ProjectId>(
    "docs-vault:activeProjectId",
    fallbackProjectId,
  );
  // 保存済み id が現環境に存在しない場合はフォールバックする。
  const activeProjectId = projects[storedProjectId] ? storedProjectId : fallbackProjectId;

  const [specs, setSpecs] = useState<Spec[]>(initialSpecs);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const project = projects[activeProjectId];
  const selectedSpec = specs.find((spec) => spec.documentId === routeDocumentId) ?? null;

  // 不正な documentId への直リンクはトップへ戻す。
  useEffect(() => {
    if (routeDocumentId && !selectedSpec) navigate("/", { replace: true });
  }, [routeDocumentId, selectedSpec, navigate]);

  // 別プロジェクトの Spec に直リンクされたら、そのプロジェクトへ自動で切り替える。
  useEffect(() => {
    if (selectedSpec && selectedSpec.projectId !== activeProjectId) {
      setActiveProjectId(selectedSpec.projectId);
    }
  }, [selectedSpec, activeProjectId, setActiveProjectId]);

  const projectSpecs = specs.filter((spec) => spec.projectId === activeProjectId);
  const tags = useMemo(
    () => [...new Set(projectSpecs.flatMap((spec) => spec.tags))],
    [projectSpecs],
  );
  const filteredSpecs = useMemo(() => {
    return projectSpecs.filter((spec) => {
      const query = search.trim().replace(/^#/, "").toLowerCase();
      const matchesSearch =
        !query ||
        spec.title.toLowerCase().includes(query) ||
        spec.category.toLowerCase().includes(query) ||
        spec.tags.some((tag) => tag.toLowerCase().includes(query));
      const matchesTag = !activeTag || spec.tags.includes(activeTag);
      return matchesSearch && matchesTag;
    });
  }, [projectSpecs, search, activeTag]);

  const switchProject = (id: ProjectId) => {
    setActiveProjectId(id);
    setSearch("");
    setActiveTag(null);
    navigate("/");
  };

  // documentId から URL パスを生成する。最後のハイフンで分割するため、
  // projectKey 自体がハイフンを含んでも（OKAMU-AGENT-1）安全に扱える。
  const specPath = (spec: Spec) => {
    const parsed = parseDocumentId(spec.documentId);
    return parsed ? `/specification/${parsed.projectKey}/${parsed.sequence}` : "/";
  };

  const selectSpec = (documentId: string) => {
    const spec = specs.find((s) => s.documentId === documentId);
    if (spec) navigate(specPath(spec));
  };

  const setActiveTab = (tab: Tab) => {
    if (!routeProjectKey || !routeSequence) return;
    const base = `/specification/${routeProjectKey}/${routeSequence}`;
    navigate(tab === "flow" ? `${base}/flow` : base);
  };

  const updateSpec = (updated: Spec) => {
    setSpecs((current) =>
      current.map((spec) => (spec.documentId === updated.documentId ? updated : spec)),
    );
  };

  const list = (
    <SpecList
      projects={projectList}
      activeProjectId={activeProjectId}
      onProject={switchProject}
      search={search}
      onSearch={setSearch}
      specs={filteredSpecs}
      selectedSpecId={routeDocumentId}
      onSelect={selectSpec}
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
    selectedSpec ? (
      <SpecDetail
        spec={selectedSpec}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateSpec={updateSpec}
        onBack={onBack}
        isMobile={isMobile}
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
        filteredCount={filteredSpecs.length}
      />
    );

  const shell = isMobile ? (
    <div style={shellStyle(true)}>
      {selectedSpec ? <div style={panelStyle}>{detailContent(() => navigate("/"))}</div> : list}
    </div>
  ) : (
    <div style={shellStyle(false)}>
      {list}
      <div style={panelStyle}>{detailContent()}</div>
    </div>
  );

  return (
    <OnboardingProvider steps={docsTourSteps} storageKey={DOCS_TOUR_KEY}>
      {shell}
    </OnboardingProvider>
  );
}
