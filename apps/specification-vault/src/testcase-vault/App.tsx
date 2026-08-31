import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, UIEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  formatDocumentId,
  nextSequence,
  parseDocumentId,
  projectKeyOf,
} from "@specificationvault/domain";
import { OnboardingProvider } from "@specificationvault/onboarding";
import { projects, testcases as initialTestcases } from "./loader";
import { TESTCASE_TOUR_KEY, testcaseTourSteps } from "./onboarding";
import { getScenarios } from "./features/testcase/gherkinParser";
import { rollupRunStatus, scenarioStatus } from "./constants";
import { TestCaseDetail, TestCaseList } from "./features/testcase";
import type { Tab } from "./features/testcase";
import { useIsMobile } from "./hooks/useIsMobile";
import type { ScenarioResult, ScenarioRun, StepResult, TestCase, TestRun } from "./types";

const firstCase =
  initialTestcases.find((c) => c.projectId === "aurora") ?? initialTestcases[0] ?? null;

const defaultProjectId = firstCase?.projectId ?? projects[0]?.id ?? "";

// documentId 起点の URL。/:projectKey/:sequence[/:tab]（basename "/testcase" 配下）。
// 2 セグメントを連結したものが documentId そのものになる。
// 例: documentId="TAMUSITE-15" → /TAMUSITE/15
const TESTCASE_BASE = "/testcase";

const pathFor = (c: TestCase, tab?: Tab) => {
  const parsed = parseDocumentId(c.documentId);
  if (!parsed) return "/";
  return (
    TESTCASE_BASE +
    "/" +
    [parsed.projectKey, String(parsed.sequence), tab && tab !== "gherkin" ? tab : null]
      .filter((x): x is string => !!x)
      .map(encodeURIComponent)
      .join("/")
  );
};

// 一覧（プロジェクトのみ・詳細未選択）のパス。詳細と同じく projectKey（大文字）を
// 使い、URL の第1セグメントの意味を1つに保つ。
const listPath = (projectKey: string) => TESTCASE_BASE + "/" + encodeURIComponent(projectKey);

// projectId（小文字ケバブ）から projectKey（大文字）を求める。
const keyOfProjectId = (pid: string) =>
  projectKeyOf(projects.find((p) => p.id === pid) ?? { id: pid });

// projectKey から projectId を引く。未知のキーは小文字化して最善努力で返す
// （testcase-vault に無いプロジェクトへの直リンクでも、要求された対象を提示するため）。
const projectIdOfKey = (key: string) =>
  projects.find((p) => projectKeyOf(p) === key)?.id ?? key.toLowerCase();

// specification-vault からの「この仕様に対応するテストを開く」問い合わせ用セグメント。
// projectKey は必ず大文字なので、小文字のこの語と衝突しない。
const BY_SPECIFICATION = "by-specification";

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

export function TestCaseApp() {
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

  // ---- URL から project / documentId / tab を導出（documentId 起点の画面遷移） ----
  const localPath = location.pathname.replace(/^\/testcase(?:\/|$)/, "");
  const seg = localPath.split("/").filter(Boolean).map(decodeURIComponent);
  const [urlFirst, urlSecond, urlTab] = seg;

  // 第1セグメントが "by-specification" なら、第2セグメントは相手アプリの
  // Specification の documentId。specificationId による逆引きで解決する。
  const bySpecificationId = urlFirst === BY_SPECIFICATION ? (urlSecond ?? null) : null;
  const routeDocumentId =
    !bySpecificationId && urlFirst && urlSecond ? `${urlFirst}-${urlSecond}` : null;

  const current = bySpecificationId
    ? (testcases.find((c) => c.specificationId === bySpecificationId) ?? null)
    : routeDocumentId
      ? (testcases.find((c) => c.documentId === routeDocumentId) ?? null)
      : null;
  const selectedDocumentId = current?.documentId ?? null;

  // URL がプロジェクトを指す場合は（testcase-vault に存在しなくても）それを採用する。
  // 存在しない projectId へ無関係な既定プロジェクトでフォールバックすると、
  // 別アプリ（specification-vault）からの直リンクが誤ったプロジェクトを表示してしまう。
  const requestedProjectKey =
    bySpecificationId !== null
      ? (parseDocumentId(bySpecificationId)?.projectKey ?? null)
      : urlFirst && urlSecond
        ? urlFirst
        : null;
  const projectId =
    current?.projectId ??
    (requestedProjectKey ? projectIdOfKey(requestedProjectKey) : null) ??
    defaultProjectId;

  // 特定のテストケースを指すディープリンクなのに解決できなかった場合。
  // （対応 testcase 未作成 / プロジェクト自体が testcase-vault に無い等）
  const notFound = Boolean((bySpecificationId ?? routeDocumentId) && !current);
  const activeTab: Tab = urlTab === "history" ? "history" : "gherkin";
  const mobileScreen: "list" | "detail" = selectedDocumentId || notFound ? "detail" : "list";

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

  // 逆引きで解決できたら正準 URL（/:projectKey/:sequence）へ置き換える。
  // アドレスバーに問い合わせ形式が残ると、戻る/進むや共有時に紛らわしいため。
  useEffect(() => {
    if (bySpecificationId && current) navigate(pathFor(current), { replace: true });
  }, [bySpecificationId, current, navigate]);

  // URL の documentId が変わったら、そのテストケースを読み込む。
  // testcases を依存に入れないことで、チェック更新では再読込しない（編集内容を保持）。
  useEffect(() => {
    if (!selectedDocumentId) return;
    const c = testcases.find((x) => x.documentId === selectedDocumentId);
    if (!c) return;
    clearTimers();
    setDraftGherkin(c.gherkin);
    setDirty(false);
    setSaved(false);
    setScenariosSynced(checkedScenarios(c.gherkin, c.checkedIds));
    setGherkinMode("view");
    setEditorFocused(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDocumentId]);

  // ---- navigation actions ----
  const selectCase = (documentId: string) => {
    const c = testcases.find((x) => x.documentId === documentId);
    if (c) navigate(pathFor(c));
  };

  const onProject = (pid: string) => {
    setQuery("");
    const first = testcases.find((c) => c.projectId === pid);
    navigate(first ? pathFor(first) : listPath(keyOfProjectId(pid)));
  };

  const onTitle = (v: string) => {
    setTestcases((cs) =>
      cs.map((c) => (c.documentId === selectedDocumentId ? { ...c, title: v } : c)),
    );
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
        c.documentId === selectedDocumentId
          ? { ...c, gherkin: v, updatedAt: now, checkedIds: [] }
          : c,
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
      cs.map((c) => (c.documentId === selectedDocumentId ? { ...c, runs: [run, ...c.runs] } : c)),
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
    if (!selectedDocumentId) return;
    const passIds = scenarios.filter((s) => scenarioStatus(s.steps) === "pass").map((s) => s.id);
    setTestcases((cs) => {
      const c = cs.find((x) => x.documentId === selectedDocumentId);
      if (!c) return cs;
      const prev = c.checkedIds ?? [];
      if (prev.length === passIds.length && passIds.every((id) => prev.includes(id))) return cs;
      return cs.map((x) =>
        x.documentId === selectedDocumentId ? { ...x, checkedIds: passIds } : x,
      );
    });
  }, [scenarios, selectedDocumentId]);

  const onToggleRun = (id: string) => {
    setExpanded((e) => ({ ...e, [id]: !e[id] }));
  };

  const setTab = (t: Tab) => {
    if (current) navigate(pathFor(current, t));
  };

  const onBack = () => navigate(listPath(keyOfProjectId(projectId)));

  const newCase = () => {
    // 暫定の documentId。project 内の連番は SPECIFICATION と共有する番号空間だが、
    // testcase-vault からは specification-vault 側の採番済み番号が見えないため確定値にできない。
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
    let idx = filteredCases.findIndex((c) => c.documentId === selectedDocumentId);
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
      selectedId={selectedDocumentId}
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
        {bySpecificationId
          ? `仕様「${bySpecificationId}」に対応するテストケースは未作成です`
          : `「${routeDocumentId}」に対応するテストケースは未作成です`}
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
    <OnboardingProvider steps={testcaseTourSteps} storageKey={TESTCASE_TOUR_KEY}>
      {shell}
    </OnboardingProvider>
  );
}
