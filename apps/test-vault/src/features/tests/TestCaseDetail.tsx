import type { CSSProperties, KeyboardEvent, RefObject, UIEvent } from "react";
import { ArrowLeft } from "lucide-react";
import type { ScenarioRun, TestCase, TestRun } from "../../types";
import { GherkinEditor } from "./GherkinEditor";
import { TestRunner } from "./TestRunner";
import { TestRunHistory } from "./TestRunHistory";

export type Tab = "gherkin" | "runner" | "history";

type Props = {
  testcase: TestCase;
  activeTab: Tab;
  setTab: (t: Tab) => void;
  onTitle: (v: string) => void;
  onBack?: () => void;
  // gherkin editor
  draftGherkin: string;
  gherkinMode: "view" | "edit";
  dirty: boolean;
  saved: boolean;
  editorFocused: boolean;
  taRef: RefObject<HTMLTextAreaElement | null>;
  gutRef: RefObject<HTMLDivElement | null>;
  setViewMode: () => void;
  setEditMode: () => void;
  onGherkin: (value: string) => void;
  onGherkinKey: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  onEditorScroll: (e: UIEvent<HTMLTextAreaElement>) => void;
  onEditorFocus: () => void;
  onEditorBlur: () => void;
  doSave: () => void;
  // runner
  scenarios: ScenarioRun[];
  runningId: string | null;
  ranIds: Record<string, boolean>;
  signature: boolean;
  onCheckAll: () => void;
  onCheckScenario: (id: string) => void;
  onRunAll: () => void;
  onRunScenario: (id: string) => void;
  onToggleStep: (id: string, stepIndex: number) => void;
  onToggleScenario: (id: string) => void;
  onResetScenario: (id: string) => void;
  // history
  runs: TestRun[];
  expanded: Record<string, boolean>;
  onToggleRun: (id: string) => void;
};

const tabStyle = (active: boolean): CSSProperties => ({
  background: "transparent",
  border: "none",
  borderBottom: `2px solid ${active ? "#1A1A22" : "transparent"}`,
  color: active ? "#1A1A22" : "#71717A",
  fontSize: 13,
  fontWeight: 600,
  padding: "4px 0 8px",
  cursor: "pointer",
  transition: "color 0.12s",
});

export function TestCaseDetail(props: Props) {
  const { testcase, activeTab, setTab, onTitle, onBack, dirty } = props;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
      <div
        style={{
          padding: "12px 16px 0",
          borderBottom: "1px solid rgba(20,20,35,0.07)",
          background: "rgba(255,255,255,0.35)",
          flex: "0 0 auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {onBack && (
            <button
              onClick={onBack}
              aria-label="戻る"
              style={{
                background: "transparent",
                border: "none",
                color: "#71717A",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <input
            value={testcase.title}
            onChange={(e) => onTitle(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#1A1A22",
              fontSize: 15,
              fontWeight: 600,
              padding: 0,
              flex: 1,
              minWidth: 0,
            }}
          />
          {testcase.specId && (
            <span
              style={{
                fontSize: 10,
                fontFamily: "'JetBrains Mono',monospace",
                color: "#71717A",
                whiteSpace: "nowrap",
              }}
            >
              → {testcase.specId}
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
          <button onClick={() => setTab("gherkin")} style={tabStyle(activeTab === "gherkin")}>
            Gherkin
            {dirty && <span style={{ color: "#71717A", marginLeft: 4 }}>•</span>}
          </button>
          <button onClick={() => setTab("runner")} style={tabStyle(activeTab === "runner")}>
            実行
          </button>
          <button onClick={() => setTab("history")} style={tabStyle(activeTab === "history")}>
            履歴
          </button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        {activeTab === "gherkin" && (
          <GherkinEditor
            draftGherkin={props.draftGherkin}
            mode={props.gherkinMode}
            dirty={props.dirty}
            saved={props.saved}
            editorFocused={props.editorFocused}
            taRef={props.taRef}
            gutRef={props.gutRef}
            setViewMode={props.setViewMode}
            setEditMode={props.setEditMode}
            onGherkin={props.onGherkin}
            onGherkinKey={props.onGherkinKey}
            onEditorScroll={props.onEditorScroll}
            onEditorFocus={props.onEditorFocus}
            onEditorBlur={props.onEditorBlur}
            doSave={props.doSave}
            scenarios={props.scenarios}
            onCheckAll={props.onCheckAll}
            onCheckScenario={props.onCheckScenario}
          />
        )}
        {activeTab === "runner" && (
          <TestRunner
            scenarios={props.scenarios}
            runningId={props.runningId}
            ranIds={props.ranIds}
            signature={props.signature}
            onRunAll={props.onRunAll}
            onRunScenario={props.onRunScenario}
            onToggleStep={props.onToggleStep}
            onToggleScenario={props.onToggleScenario}
            onResetScenario={props.onResetScenario}
          />
        )}
        {activeTab === "history" && (
          <TestRunHistory
            runs={props.runs}
            expanded={props.expanded}
            onToggle={props.onToggleRun}
          />
        )}
      </div>
    </div>
  );
}
