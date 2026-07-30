import { useEffect, useMemo, useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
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
  // URL からの id 起点ルーティング。プロジェクト名を動的セグメントに持つ
  // /spec/:projectId/:fileId と /spec/:projectId/:fileId/flow を扱う。
  // Spec の内部 id は `${projectId}-${fileId}`（loader.ts 参照）なので相互変換する。
  const match = useMatch("/spec/:projectId/:fileId/*");
  const routeProjectId = match?.params.projectId ?? null;
  const routeFileId = match?.params.fileId ?? null;
  const routeSpecId = routeProjectId && routeFileId ? `${routeProjectId}-${routeFileId}` : null;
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
  const selectedSpec = specs.find((spec) => spec.id === routeSpecId) ?? null;

  // 不正な id への直リンクはトップへ戻す。
  useEffect(() => {
    if (routeSpecId && !selectedSpec) navigate("/", { replace: true });
  }, [routeSpecId, selectedSpec, navigate]);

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

  // Spec の内部 id（`${projectId}-${fileId}`）から URL パスを生成する。
  // projectId 自体にハイフンを含んでも壊れないよう、長さで前置詞を除去する。
  const specPath = (spec: Spec) =>
    `/spec/${spec.projectId}/${spec.id.slice(spec.projectId.length + 1)}`;

  const selectSpec = (id: string) => {
    const spec = specs.find((s) => s.id === id);
    if (spec) navigate(specPath(spec));
  };

  const setActiveTab = (tab: Tab) => {
    if (!routeProjectId || !routeFileId) return;
    const base = `/spec/${routeProjectId}/${routeFileId}`;
    navigate(tab === "flow" ? `${base}/flow` : base);
  };

  const updateSpec = (updated: Spec) => {
    setSpecs((current) => current.map((spec) => (spec.id === updated.id ? updated : spec)));
  };

  const list = (
    <SpecList
      projects={projectList}
      activeProjectId={activeProjectId}
      onProject={switchProject}
      search={search}
      onSearch={setSearch}
      specs={filteredSpecs}
      selectedSpecId={routeSpecId}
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
