import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, UIEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { formatDocumentId, nextSequence, projectKeyOf } from "@specvault/domain";
import { OnboardingProvider } from "@specvault/onboarding";
import { projects, testcases as initialTestcases } from "./loader";
import { TEST_TOUR_KEY, testTourSteps } from "./onboarding";
import { getScenarios } from "./features/tests/gherkinParser";
import { rollupRunStatus, scenarioStatus } from "./constants";
import { TestCaseDetail, TestCaseList } from "./features/tests";
import type { Tab } from "./features/tests";
import { useIsMobile } from "./hooks/useIsMobile";
import type { ScenarioResult, ScenarioRun, StepResult, TestCase, TestRun } from "./types";

const firstCase =
  initialTestcases.find((c) => c.projectId === "aurora") ?? initialTestcases[0] ?? null;

const defaultProjectId = firstCase?.projectId ?? projects[0]?.id ?? "";

// URL のセグメント表現。id はプロジェクト接頭辞を除いた短縮形にする。
// 例: projectId="tamusite", id="tamusite-ai-roi-dashboard" → "ai-roi-dashboard"
const shortId = (c: TestCase) =>
  c.id.startsWith(`${c.projectId}-`) ? c.id.slice(c.projectId.length + 1) : c.id;

// テストケース1件のパス（タブが gherkin の場合はタブを省略してURLを短く保つ）
const pathFor = (c: TestCase, tab?: Tab) =>
  "/" +
  [c.projectId, shortId(c), tab && tab !== "gherkin" ? tab : null]
    .filter((x): x is string => !!x)
    .map(encodeURIComponent)
    .join("/");

// 一覧（プロジェクトのみ・詳細未選択）のパス
const listPath = (pid: string) => "/" + encodeURIComponent(pid);

const pendingScenarios = (gherkin: string): ScenarioRun[] =>
  getScenarios(gherkin).map((s) => ({
    id: s.id,
    name: s.name,
    outline: s.outline,
    bgCount: s.background.length,
    steps: [
      ...s.background.map((st) => ({
        keyword: st.keyword,
        text: st.text,
        status: "pending" as StepResult["status"],
        fromBackground: true,
      })),
      ...s.steps.map((st) => ({
        keyword: st.keyword,
        text: st.text,
        status: "pending" as StepResult["status"],
      })),
    ],
  }));

// checkedIds（チェック済みシナリオ）を反映したライブ状態を組み立てる。
const checkedScenarios = (gherkin: string, checkedIds?: string[]): ScenarioRun[] => {
  const checked = new Set(checkedIds ?? []);
  return pendingScenarios(gherkin).map((s) =>
    checked.has(s.id)
      ? { ...s, steps: s.steps.map((st) => ({ ...st, status: "pass" as StepResult["status"] })) }
      : s,
  );
};

const toScenarioResult = (s: ScenarioRun): ScenarioResult => ({
  id: s.id,
  name: s.name,
  outline: s.outline,
  bgCount: s.bgCount,
  status: rollupRunStatus(s.steps),
  stepResults: s.steps.map((st) => ({
    keyword: st.keyword,
    text: st.text,
    status: st.status,
    fromBackground: st.fromBackground,
  })),
});

const nowStamp = () => new Date().toISOString().slice(0, 19).replace("T", " ");

const NEW_TEMPLATE = `Feature: 新しい機能

  Scenario: シナリオ名
    Given 前提条件
    When 操作する
    Then 期待結果`;

const panelStyle = {
  flex: 1,
  display: "flex",
  flexDirection: "column" as const,
  height: "100%",
  minWidth: 0,
  borderRadius: 12,
  overflow: "hidden",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.8)",
};

export function App() {
  const isMobile = useIsMobile();

  const location = useLocation();
  const navigate = useNavigate();

  const [testcases, setTestcases] = useState<TestCase[]>(initialTestcases);
  const [query, setQuery] = useState("");
  const [gherkinMode, setGherkinMode] = useState<"view" | "edit">("view");
  const [draftGherkin, setDraftGherkin] = useState(firstCase?.gherkin ?? "");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editorFocused, setEditorFocused] = useState(false);
  const [scenarios, setScenarios] = useState<ScenarioRun[]>(() =>
    firstCase ? checkedScenarios(firstCase.gherkin, firstCase.checkedIds) : [],
  );
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // ---- URL から project / id / tab を導出（id 起点の画面遷移） ----
  const seg = location.pathname.split("/").filter(Boolean).map(decodeURIComponent);
  const [urlProject, urlShortId, urlTab] = seg;
  const current =
    urlProject && urlShortId
      ? (testcases.find(
          (c) => c.projectId === urlProject && (shortId(c) === urlShortId || c.id === urlShortId),
        ) ?? null)
      : null;
  const selectedId = current?.id ?? null;
  // URL がプロジェクトを指す場合は（test-vault に存在しなくても）それを採用する。
  // 存在しない projectId へ無関係な既定プロジェクトでフォールバックすると、
  // 別アプリ（docs-vault）からの直リンクが誤ったプロジェクトを表示してしまう。
  const projectId = current?.projectId ?? urlProject ?? defaultProjectId;
  // 特定のテストケースを指すディープリンクなのに解決できなかった場合。
  // （対応 testcase 未作成 / プロジェクト自体が test-vault に無い等）
  const notFound = Boolean(urlProject && urlShortId && !current);
  const activeTab: Tab = urlTab === "history" ? "history" : "gherkin";
  const mobileScreen: "list" | "detail" = selectedId || notFound ? "detail" : "list";

  const taRef = useRef<HTMLTextAreaElement | null>(null);
  const gutRef = useRef<HTMLDivElement | null>(null);
  const scenariosRef = useRef<ScenarioRun[]>(scenarios);
  const sv = useRef<number | undefined>(undefined);

  const setScenariosSynced = (next: ScenarioRun[]) => {
    scenariosRef.current = next;
    setScenarios(next);
  };

  const clearTimers = () => {
    window.clearTimeout(sv.current);
  };

  useEffect(() => clearTimers, []);

  const filteredCases = useMemo(() => {
    const q = query.trim().replace(/^#/, "");
    return testcases.filter(
      (c) =>
        c.projectId === projectId &&
        (q === "" || c.title.includes(q) || c.tags.some((t) => t.includes(q))),
    );
  }, [testcases, projectId, query]);

  // URL の id が変わったら、そのテストケースを読み込む（id 起点の画面遷移）。
  // testcases を依存に入れないことで、チェック更新では再読込しない（編集内容を保持）。
  useEffect(() => {
    if (!selectedId) return;
    const c = testcases.find((x) => x.id === selectedId);
    if (!c) return;
    clearTimers();
    setDraftGherkin(c.gherkin);
    setDirty(false);
    setSaved(false);
    setScenariosSynced(checkedScenarios(c.gherkin, c.checkedIds));
    setGherkinMode("view");
    setEditorFocused(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // ---- navigation actions ----
  const selectCase = (id: string) => {
    const c = testcases.find((x) => x.id === id);
    if (c) navigate(pathFor(c));
  };

  const onProject = (pid: string) => {
    setQuery("");
    const first = testcases.find((c) => c.projectId === pid);
    navigate(first ? pathFor(first) : listPath(pid));
  };

  const onTitle = (v: string) => {
    setTestcases((cs) => cs.map((c) => (c.id === selectedId ? { ...c, title: v } : c)));
  };

  const setViewMode = () => {
    setGherkinMode("view");
    setEditorFocused(false);
  };
  const setEditMode = () => {
    setGherkinMode("edit");
    window.setTimeout(() => taRef.current?.focus(), 0);
  };

  const onGherkin = (value: string) => {
    setDraftGherkin(value);
    setDirty(true);
    setSaved(false);
  };
  const onGherkinKey = (e: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const ta = e.currentTarget;
      const st = ta.selectionStart;
      const en = ta.selectionEnd;
      const v = ta.value;
      const nv = `${v.slice(0, st)}  ${v.slice(en)}`;
      setDraftGherkin(nv);
      setDirty(true);
      setSaved(false);
      requestAnimationFrame(() => {
        ta.selectionStart = ta.selectionEnd = st + 2;
      });
    }
  };
  const onEditorScroll = (e: UIEvent<HTMLTextAreaElement>) => {
    if (gutRef.current) gutRef.current.scrollTop = e.currentTarget.scrollTop;
  };

  const doSave = () => {
    const v = draftGherkin;
    const now = nowStamp();
    setTestcases((cs) =>
      cs.map((c) =>
        c.id === selectedId ? { ...c, gherkin: v, updatedAt: now, checkedIds: [] } : c,
      ),
    );
    setDirty(false);
    setSaved(true);
    // 編集保存でシナリオ構成が変わりうるため、チェック状態はリセット
    setScenariosSynced(pendingScenarios(v));
    window.clearTimeout(sv.current);
    sv.current = window.setTimeout(() => setSaved(false), 1500);
  };

  const saveRun = (scope: "all" | "scenario", results: ScenarioResult[]) => {
    const overallStatus = results.every((r) => r.status === "pass")
      ? "pass"
      : results.every((r) => r.status === "fail")
        ? "fail"
        : "partial";
    const run: TestRun = {
      id: `r${Date.now()}`,
      runAt: nowStamp(),
      overallStatus,
      scope,
      scenarioResults: results,
    };
    setTestcases((cs) =>
      cs.map((c) => (c.id === selectedId ? { ...c, runs: [run, ...c.runs] } : c)),
    );
  };

  // ---- チェック（即時・アニメーションなし） ----
  // Gherkin プレビューのボタン用。クリックでシナリオ/Feature の確認状態をトグルする。
  // チェック状態（pass）の永続化は checkedIds 同期 effect が担う。
  const checkScenario = (scId: string) => {
    const sc = scenariosRef.current.find((s) => s.id === scId);
    if (!sc || sc.steps.length === 0) return;
    const checked = scenarioStatus(sc.steps) === "pass";
    const nextStatus: StepResult["status"] = checked ? "pending" : "pass";
    const next = scenariosRef.current.map((s) =>
      s.id === scId ? { ...s, steps: s.steps.map((st) => ({ ...st, status: nextStatus })) } : s,
    );
    setScenariosSynced(next);
    if (!checked) saveRun("scenario", [toScenarioResult(next.find((s) => s.id === scId)!)]);
  };

  const checkAll = () => {
    const all = scenariosRef.current;
    const checkable = all.filter((s) => s.steps.length > 0);
    if (!checkable.length) return;
    const allChecked = checkable.every((s) => scenarioStatus(s.steps) === "pass");
    const nextStatus: StepResult["status"] = allChecked ? "pending" : "pass";
    const next = all.map((s) => ({
      ...s,
      steps: s.steps.map((st) => ({ ...st, status: nextStatus })),
    }));
    setScenariosSynced(next);
    if (!allChecked) saveRun("all", next.map(toScenarioResult));
  };

  // ライブのチェック状態（pass のシナリオ）を testcase.checkedIds に同期し、
  // サイドバーのステータス（完了/実行中/未実行）と一覧表示を連動させる。
  useEffect(() => {
    if (!selectedId) return;
    const passIds = scenarios.filter((s) => scenarioStatus(s.steps) === "pass").map((s) => s.id);
    setTestcases((cs) => {
      const c = cs.find((x) => x.id === selectedId);
      if (!c) return cs;
      const prev = c.checkedIds ?? [];
      if (prev.length === passIds.length && passIds.every((id) => prev.includes(id))) return cs;
      return cs.map((x) => (x.id === selectedId ? { ...x, checkedIds: passIds } : x));
    });
  }, [scenarios, selectedId]);

  const onToggleRun = (id: string) => {
    setExpanded((e) => ({ ...e, [id]: !e[id] }));
  };

  const setTab = (t: Tab) => {
    if (current) navigate(pathFor(current, t));
  };

  const onBack = () => navigate(listPath(projectId));

  const newCase = () => {
    const id = `tc-${Date.now()}`;
    // 暫定の documentId。project 内の連番は SPECIFICATION と共有する番号空間だが、
    // test-vault からは docs-vault 側の採番済み番号が見えないため確定値にできない。
    // ファイルとして保存する際に `node scripts/assign-document-ids.mjs` が正式な
    // 番号を割り当てる。
    const projectKey = projectKeyOf(projects.find((p) => p.id === projectId) ?? { id: projectId });
    const provisionalId = formatDocumentId(
      projectKey,
      nextSequence(
        projectKey,
        testcases.map((c) => c.documentId),
      ),
    );
    const nc: TestCase = {
      id,
      documentId: provisionalId,
      documentType: "TESTCASE",
      projectId,
      title: "新規テストケース",
      tags: [],
      gherkin: NEW_TEMPLATE,
      runs: [],
    };
    setTestcases((cs) => [nc, ...cs]);
    navigate(pathFor(nc));
  };

  const moveSel = (d: number) => {
    if (!filteredCases.length) return;
    let idx = filteredCases.findIndex((c) => c.id === selectedId);
    idx = Math.max(0, Math.min(filteredCases.length - 1, idx < 0 ? 0 : idx + d));
    navigate(pathFor(filteredCases[idx]));
  };

  // ---- keyboard ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const tag = (target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || target.isContentEditable;
      if (typing) {
        if (e.key === "Escape") target.blur();
        return;
      }
      const k = e.key.toLowerCase();
      if (k === "e") {
        setTab("gherkin");
      } else if (k === "h") {
        setTab("history");
      } else if (k === "n") {
        e.preventDefault();
        newCase();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        moveSel(1);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        moveSel(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  });

  const projectName = projects.find((p) => p.id === projectId)?.name ?? "";

  const detail = current && (
    <TestCaseDetail
      testcase={current}
      activeTab={activeTab}
      setTab={setTab}
      onTitle={onTitle}
      onBack={isMobile ? onBack : undefined}
      isMobile={isMobile}
      draftGherkin={draftGherkin}
      gherkinMode={gherkinMode}
      dirty={dirty}
      saved={saved}
      editorFocused={editorFocused}
      taRef={taRef}
      gutRef={gutRef}
      setViewMode={setViewMode}
      setEditMode={setEditMode}
      onGherkin={onGherkin}
      onGherkinKey={onGherkinKey}
      onEditorScroll={onEditorScroll}
      onEditorFocus={() => setEditorFocused(true)}
      onEditorBlur={() => setEditorFocused(false)}
      doSave={doSave}
      scenarios={scenarios}
      onCheckAll={checkAll}
      onCheckScenario={checkScenario}
      runs={current.runs}
      expanded={expanded}
      onToggleRun={onToggleRun}
    />
  );

  const list = (
    <TestCaseList
      projects={projects}
      projectId={projectId}
      onProject={onProject}
      query={query}
      onQuery={setQuery}
      cases={filteredCases}
      selectedId={selectedId}
      onSelect={selectCase}
      onNew={newCase}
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
      <div style={{ fontSize: 15, color: "var(--text)", fontWeight: 600 }}>{projectName}</div>
      <div style={{ fontSize: 13, color: "var(--text-dim)" }}>テストケースを選択してください</div>
    </div>
  );

  // 解決できないディープリンク向けの明示的な not-found 表示。
  // 無関係なプロジェクトを表示する代わりに、要求された対象を提示する。
  const notFoundState = (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        padding: 24,
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 15, color: "var(--text)", fontWeight: 600 }}>
        テストケースが見つかりません
      </div>
      <div style={{ fontSize: 13, color: "var(--text-dim)" }}>
        「{urlProject}/{urlShortId}」に対応するテストケースは未作成です
      </div>
    </div>
  );

  const detailPane = detail ?? (notFound ? notFoundState : emptyState);

  const shell = isMobile ? (
    <div
      style={{
        display: "flex",
        padding: 12,
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      {mobileScreen === "list" ? (
        list
      ) : (
        <div className="glass" style={panelStyle}>
          {detailPane}
        </div>
      )}
    </div>
  ) : (
    <div
      style={{
        display: "flex",
        gap: 12,
        padding: 12,
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontSize: 13,
      }}
    >
      {list}
      <div className="glass" style={panelStyle}>
        {detailPane}
      </div>
    </div>
  );

  return (
    <OnboardingProvider steps={testTourSteps} storageKey={TEST_TOUR_KEY}>
      {shell}
    </OnboardingProvider>
  );
}
