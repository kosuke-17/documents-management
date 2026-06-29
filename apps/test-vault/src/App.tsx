import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, UIEvent } from "react";
import { products, testcases as initialTestcases } from "./loader";
import { getScenarios } from "./features/tests/gherkinParser";
import { rollupRunStatus, scenarioStatus } from "./constants";
import { TestCaseDetail, TestCaseList } from "./features/tests";
import type { Tab } from "./features/tests";
import { useIsMobile } from "./hooks/useIsMobile";
import type { ScenarioResult, ScenarioRun, StepResult, TestCase, TestRun } from "./types";

const firstCase =
  initialTestcases.find((c) => c.productId === "aurora") ?? initialTestcases[0] ?? null;

const ALL = "__all__";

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
  background: "rgba(255,255,255,0.68)",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.8)",
};

export function App() {
  const isMobile = useIsMobile();

  const [testcases, setTestcases] = useState<TestCase[]>(initialTestcases);
  const [productId, setProductId] = useState(firstCase?.productId ?? products[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(firstCase?.id ?? null);
  const [activeTab, setActiveTab] = useState<Tab>("gherkin");
  const [gherkinMode, setGherkinMode] = useState<"view" | "edit">("view");
  const [draftGherkin, setDraftGherkin] = useState(firstCase?.gherkin ?? "");
  const [dirty, setDirty] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editorFocused, setEditorFocused] = useState(false);
  const [scenarios, setScenarios] = useState<ScenarioRun[]>(() =>
    firstCase ? pendingScenarios(firstCase.gherkin) : [],
  );
  const [runningId, setRunningId] = useState<string | null>(null); // scenarioId | "__all__" | null
  const [ranIds, setRanIds] = useState<Record<string, boolean>>({});
  const [signature, setSignature] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [mobileScreen, setMobileScreen] = useState<"list" | "detail">("list");

  const taRef = useRef<HTMLTextAreaElement | null>(null);
  const gutRef = useRef<HTMLDivElement | null>(null);
  const scenariosRef = useRef<ScenarioRun[]>(scenarios);
  // ケースごとのチェック/実行ライブ状態のスナップショット（セッション内で保持し、再選択時に復元）
  const runStateByCase = useRef<
    Record<string, { scenarios: ScenarioRun[]; ranIds: Record<string, boolean> }>
  >({});
  const t1 = useRef<number | undefined>(undefined);
  const t2 = useRef<number | undefined>(undefined);
  const sig = useRef<number | undefined>(undefined);
  const sv = useRef<number | undefined>(undefined);

  const setScenariosSynced = (next: ScenarioRun[]) => {
    scenariosRef.current = next;
    setScenarios(next);
  };

  const clearTimers = () => {
    window.clearTimeout(t1.current);
    window.clearTimeout(t2.current);
    window.clearTimeout(sig.current);
    window.clearTimeout(sv.current);
  };

  useEffect(() => clearTimers, []);

  const current = testcases.find((c) => c.id === selectedId) ?? null;

  const filteredCases = useMemo(() => {
    const q = query.trim().replace(/^#/, "");
    return testcases.filter(
      (c) =>
        c.productId === productId &&
        (q === "" || c.title.includes(q) || c.tags.some((t) => t.includes(q))),
    );
  }, [testcases, productId, query]);

  // ---- actions ----
  const resetRunState = (gherkin: string) => {
    setScenariosSynced(pendingScenarios(gherkin));
    setRunningId(null);
    setRanIds({});
    setSignature(false);
  };

  const selectCaseObj = (c: TestCase) => {
    clearTimers();
    // 離脱するケースのチェック/実行状態をスナップショット保存
    if (selectedId) {
      runStateByCase.current[selectedId] = { scenarios: scenariosRef.current, ranIds };
    }
    setSelectedId(c.id);
    setDraftGherkin(c.gherkin);
    setDirty(false);
    setSaved(false);
    // 保存済みスナップショットがあれば復元、なければ未チェックで初期化
    const snap = runStateByCase.current[c.id];
    if (snap) {
      setScenariosSynced(snap.scenarios);
      setRanIds(snap.ranIds);
      setRunningId(null);
      setSignature(false);
    } else {
      resetRunState(c.gherkin);
    }
    setGherkinMode("view");
    setEditorFocused(false);
  };

  const selectCase = (id: string) => {
    const c = testcases.find((x) => x.id === id);
    if (c) {
      selectCaseObj(c);
      if (isMobile) setMobileScreen("detail");
    }
  };

  const onProduct = (pid: string) => {
    setProductId(pid);
    setQuery("");
    const first = testcases.find((c) => c.productId === pid);
    if (first) selectCaseObj(first);
    else setSelectedId(null);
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
      cs.map((c) => (c.id === selectedId ? { ...c, gherkin: v, updatedAt: now } : c)),
    );
    setDirty(false);
    setSaved(true);
    clearTimers();
    resetRunState(v);
    window.clearTimeout(sv.current);
    sv.current = window.setTimeout(() => setSaved(false), 1500);
  };

  // ---- run engine ----
  const updateStep = (scIdx: number, stepIdx: number, status: StepResult["status"]) => {
    setScenariosSynced(
      scenariosRef.current.map((s, i) =>
        i === scIdx
          ? { ...s, steps: s.steps.map((st, j) => (j === stepIdx ? { ...st, status } : st)) }
          : s,
      ),
    );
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

  const flashSignatureIfAllPass = () => {
    const allPass =
      scenariosRef.current.length > 0 &&
      scenariosRef.current.every((s) => scenarioStatus(s.steps) === "pass");
    setSignature(allPass);
    if (allPass) sig.current = window.setTimeout(() => setSignature(false), 2000);
  };

  const runScenario = (scId: string) => {
    if (runningId) return;
    const scIdx = scenariosRef.current.findIndex((s) => s.id === scId);
    if (scIdx < 0) return;
    const stepCount = scenariosRef.current[scIdx].steps.length;
    if (!stepCount) return;
    clearTimers();
    setScenariosSynced(
      scenariosRef.current.map((s, i) =>
        i === scIdx ? { ...s, steps: s.steps.map((st) => ({ ...st, status: "pending" })) } : s,
      ),
    );
    setRunningId(scId);
    setSignature(false);
    let i = 0;
    const tick = () => {
      if (i >= stepCount) {
        setRunningId(null);
        setRanIds((r) => ({ ...r, [scId]: true }));
        saveRun("scenario", [toScenarioResult(scenariosRef.current[scIdx])]);
        flashSignatureIfAllPass();
        return;
      }
      updateStep(scIdx, i, "running");
      t1.current = window.setTimeout(() => {
        updateStep(scIdx, i, "pass");
        i += 1;
        t2.current = window.setTimeout(tick, 70);
      }, 300);
    };
    tick();
  };

  const runAll = () => {
    if (runningId) return;
    const all = scenariosRef.current;
    if (!all.length) return;
    clearTimers();
    setScenariosSynced(
      all.map((s) => ({ ...s, steps: s.steps.map((st) => ({ ...st, status: "pending" })) })),
    );
    setRunningId(ALL);
    setSignature(false);
    let si = 0;
    let ki = 0;
    const tick = () => {
      const cur = scenariosRef.current;
      if (si >= cur.length) {
        setRunningId(null);
        setRanIds(Object.fromEntries(cur.map((s) => [s.id, true])));
        saveRun("all", cur.map(toScenarioResult));
        flashSignatureIfAllPass();
        return;
      }
      const sc = cur[si];
      if (ki >= sc.steps.length) {
        si += 1;
        ki = 0;
        t2.current = window.setTimeout(tick, 70);
        return;
      }
      updateStep(si, ki, "running");
      t1.current = window.setTimeout(() => {
        updateStep(si, ki, "pass");
        ki += 1;
        t2.current = window.setTimeout(tick, 70);
      }, 300);
    };
    tick();
  };

  // ---- チェック（即時・アニメーションなし） ----
  // Gherkin プレビューのボタン用。クリックでシナリオ/Feature の確認状態をトグルする。
  const checkScenario = (scId: string) => {
    if (runningId) return;
    const sc = scenariosRef.current.find((s) => s.id === scId);
    if (!sc || sc.steps.length === 0) return;
    const checked = scenarioStatus(sc.steps) === "pass";
    const nextStatus: StepResult["status"] = checked ? "pending" : "pass";
    const next = scenariosRef.current.map((s) =>
      s.id === scId ? { ...s, steps: s.steps.map((st) => ({ ...st, status: nextStatus })) } : s,
    );
    setScenariosSynced(next);
    setRanIds((r) => {
      const n = { ...r };
      if (checked) delete n[scId];
      else n[scId] = true;
      return n;
    });
    if (!checked) saveRun("scenario", [toScenarioResult(next.find((s) => s.id === scId)!)]);
    setSignature(false);
  };

  const checkAll = () => {
    if (runningId) return;
    const all = scenariosRef.current;
    if (!all.length) return;
    const allChecked = all.every((s) => scenarioStatus(s.steps) === "pass");
    const nextStatus: StepResult["status"] = allChecked ? "pending" : "pass";
    const next = all.map((s) => ({
      ...s,
      steps: s.steps.map((st) => ({ ...st, status: nextStatus })),
    }));
    setScenariosSynced(next);
    setRanIds(allChecked ? {} : Object.fromEntries(next.map((s) => [s.id, true])));
    if (!allChecked) saveRun("all", next.map(toScenarioResult));
    setSignature(false);
  };

  const onToggleStep = (scId: string, stepIdx: number) => {
    if (runningId || !ranIds[scId]) return;
    setScenariosSynced(
      scenariosRef.current.map((s) =>
        s.id === scId
          ? {
              ...s,
              steps: s.steps.map((st, j) =>
                j === stepIdx ? { ...st, status: st.status === "pass" ? "fail" : "pass" } : st,
              ),
            }
          : s,
      ),
    );
    setSignature(false);
  };

  const onToggleScenario = (scId: string) => {
    if (runningId || !ranIds[scId]) return;
    setScenariosSynced(
      scenariosRef.current.map((s) => {
        if (s.id !== scId) return s;
        const next = s.steps.some((st) => st.status === "fail") ? "pass" : "fail";
        return { ...s, steps: s.steps.map((st) => ({ ...st, status: next })) };
      }),
    );
    setSignature(false);
  };

  const onResetScenario = (scId: string) => {
    if (runningId) return;
    clearTimers();
    setRanIds((r) => {
      const n = { ...r };
      delete n[scId];
      return n;
    });
    setScenariosSynced(
      scenariosRef.current.map((s) =>
        s.id === scId ? { ...s, steps: s.steps.map((st) => ({ ...st, status: "pending" })) } : s,
      ),
    );
    setSignature(false);
  };

  const onToggleRun = (id: string) => {
    setExpanded((e) => ({ ...e, [id]: !e[id] }));
  };

  const newCase = () => {
    const id = `tc-${Date.now()}`;
    const nc: TestCase = {
      id,
      productId,
      title: "新規テストケース",
      tags: [],
      gherkin: NEW_TEMPLATE,
      runs: [],
    };
    setTestcases((cs) => [nc, ...cs]);
    selectCaseObj(nc);
    setActiveTab("gherkin");
    if (isMobile) setMobileScreen("detail");
  };

  const moveSel = (d: number) => {
    if (!filteredCases.length) return;
    let idx = filteredCases.findIndex((c) => c.id === selectedId);
    idx = Math.max(0, Math.min(filteredCases.length - 1, idx < 0 ? 0 : idx + d));
    selectCaseObj(filteredCases[idx]);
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
      if (k === "r") {
        setActiveTab("runner");
        runAll();
      } else if (k === "e") {
        setActiveTab("gherkin");
      } else if (k === "h") {
        setActiveTab("history");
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

  const productName = products.find((p) => p.id === productId)?.name ?? "";

  const detail = current && (
    <TestCaseDetail
      testcase={current}
      activeTab={activeTab}
      setTab={setActiveTab}
      onTitle={onTitle}
      onBack={isMobile ? () => setMobileScreen("list") : undefined}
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
      runningId={runningId}
      ranIds={ranIds}
      signature={signature}
      onCheckAll={checkAll}
      onCheckScenario={checkScenario}
      onRunAll={runAll}
      onRunScenario={runScenario}
      onToggleStep={onToggleStep}
      onToggleScenario={onToggleScenario}
      onResetScenario={onResetScenario}
      runs={current.runs}
      expanded={expanded}
      onToggleRun={onToggleRun}
    />
  );

  const list = (
    <TestCaseList
      products={products}
      productId={productId}
      onProduct={onProduct}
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
      <div style={{ fontSize: 15, color: "#1A1A22", fontWeight: 600 }}>{productName}</div>
      <div style={{ fontSize: 13, color: "#71717A" }}>テストケースを選択してください</div>
    </div>
  );

  if (isMobile) {
    return (
      <div
        style={{
          display: "flex",
          padding: 12,
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
        }}
      >
        {mobileScreen === "list" ? list : <div style={panelStyle}>{detail ?? emptyState}</div>}
      </div>
    );
  }

  return (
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
      <div style={panelStyle}>{detail ?? emptyState}</div>
    </div>
  );
}
