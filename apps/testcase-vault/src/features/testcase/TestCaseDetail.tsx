import type { CSSProperties, KeyboardEvent, RefObject, UIEvent } from "react";
import { ArrowLeft, FileText } from "lucide-react";
import { parseDocumentId } from "@specificationvault/domain";
import type { ScenarioRun, TestCase, TestRun } from "../../types";
import { GherkinEditor } from "./GherkinEditor";
import { TestRunHistory } from "./TestRunHistory";
import { ScreenInfo } from "./ScreenInfo";

export type Tab = "gherkin" | "history";

// 対応する specification-vault（仕様）アプリのオリジン。dev/preview とも固定ポート。
const SPECIFICATION_VAULT_ORIGIN = "http://127.0.0.1:5173";

// 対応する仕様（Specification）の documentId から specification-vault の URL を組み立てる。
// 最後のハイフンで分割するため、projectKey がハイフンを含んでも安全。
// 形式が不正なら null を返し、リンク自体を出さない。
const specificationPath = (specificationId: string) => {
  const parsed = parseDocumentId(specificationId);
  return parsed ? `/specification/${parsed.projectKey}/${parsed.sequence}` : null;
};

type Props = {
  testcase: TestCase;
  activeTab: Tab;
  setTab: (t: Tab) => void;
  onTitle: (v: string) => void;
  onBack?: () => void;
  isMobile?: boolean;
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
  // gherkin check controls
  scenarios: ScenarioRun[];
  onCheckAll: () => void;
  onCheckScenario: (id: string) => void;
  // history
  runs: TestRun[];
  expanded: Record<string, boolean>;
  onToggleRun: (id: string) => void;
};

const tabStyle = (active: boolean): CSSProperties => ({
  background: "transparent",
  border: "none",
  borderBottom: `2px solid ${active ? "var(--text)" : "transparent"}`,
  color: active ? "var(--text)" : "var(--text-dim)",
  fontSize: 13,
  fontWeight: 600,
  padding: "4px 0 8px",
  cursor: "pointer",
  transition: "color 0.12s",
});

export function TestCaseDetail(props: Props) {
  const { testcase, activeTab, setTab, onTitle, onBack, dirty } = props;

  const specificationRoute = testcase.specificationId
    ? specificationPath(testcase.specificationId)
    : null;
  const specificationHref = specificationRoute
    ? `${SPECIFICATION_VAULT_ORIGIN}${specificationRoute}`
    : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0 }}>
      <div
        style={{
          padding: "12px 16px 0",
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-card)",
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
                color: "var(--text-dim)",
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
              color: "var(--text)",
              fontSize: 15,
              fontWeight: 600,
              padding: 0,
              flex: 1,
              minWidth: 0,
            }}
          />
          {specificationHref && (
            <a
              href={specificationHref}
              title={`仕様を開く: ${testcase.specificationId}`}
              aria-label={`仕様を開く: ${testcase.specificationId}`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                fontSize: 10,
                fontFamily: "var(--font-mono)",
                fontWeight: 600,
                color: "var(--accent)",
                textDecoration: "none",
                whiteSpace: "nowrap",
                border: "1px solid var(--border)",
                borderRadius: 6,
                padding: "3px 8px",
                flex: "0 0 auto",
              }}
            >
              <FileText size={12} />
              {!props.isMobile && "仕様を見る"}
            </a>
          )}
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
          <button onClick={() => setTab("gherkin")} style={tabStyle(activeTab === "gherkin")}>
            Gherkin
            {dirty && <span style={{ color: "var(--text-dim)", marginLeft: 4 }}>•</span>}
          </button>
          <button onClick={() => setTab("history")} style={tabStyle(activeTab === "history")}>
            履歴
          </button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        {activeTab === "gherkin" && (
          <div
            style={{
              flex: 1,
              minWidth: 0,
              display: "flex",
              flexDirection: "column",
              minHeight: 0,
            }}
          >
            <ScreenInfo
              url={testcase.url}
              queryParams={testcase.queryParams}
              isMobile={props.isMobile}
            />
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
          </div>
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
