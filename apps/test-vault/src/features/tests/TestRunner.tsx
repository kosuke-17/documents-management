import type { CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import { kwColor, scenarioStatus, scenarioStatusColor, statusColor } from "../../constants";
import type { ScenarioRun, ScenarioStatus, StepStatus } from "../../types";

type Props = {
  scenarios: ScenarioRun[];
  runningId: string | null; // scenarioId | "__all__" | null
  ranIds: Record<string, boolean>;
  signature: boolean;
  onRunAll: () => void;
  onRunScenario: (id: string) => void;
  onToggleStep: (id: string, stepIndex: number) => void;
  onToggleScenario: (id: string) => void;
  onResetScenario: (id: string) => void;
};

const STATUS_LABEL: Record<ScenarioStatus, string> = {
  pass: "PASS",
  fail: "FAIL",
  partial: "PARTIAL",
  running: "実行中",
  pending: "未実行",
};

function StepDot({ status }: { status: StepStatus }) {
  if (status === "fail") {
    return (
      <span
        style={{
          width: 12,
          flex: "0 0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#EF4444",
          fontFamily: "'JetBrains Mono',monospace",
          fontWeight: 700,
          fontSize: 12,
          lineHeight: 1,
        }}
      >
        ✕
      </span>
    );
  }
  if (status === "pending") {
    return (
      <span
        style={{
          width: 8,
          height: 8,
          flex: "0 0 auto",
          boxSizing: "border-box",
          borderRadius: "50%",
          border: "2px solid #CFCFD6",
          background: "transparent",
          margin: "0 2px",
        }}
      />
    );
  }
  return (
    <span
      style={{
        width: 8,
        height: 8,
        flex: "0 0 auto",
        borderRadius: "50%",
        background: statusColor(status),
        margin: "0 2px",
        animation: status === "running" ? "tv-pulse 1s ease-in-out infinite" : undefined,
      }}
    />
  );
}

/** カード左の状態ボックス。実行後はクリックで pass↔fail を一括反転。 */
function StatusBox({
  status,
  clickable,
  onClick,
}: {
  status: ScenarioStatus;
  clickable: boolean;
  onClick: () => void;
}) {
  const col = scenarioStatusColor(status);
  const glyph =
    status === "pass" ? "●" : status === "fail" ? "✕" : status === "running" ? "◍" : "○";
  return (
    <span
      onClick={(e) => {
        if (!clickable) return;
        e.stopPropagation();
        onClick();
      }}
      title={clickable ? "クリックで pass / fail を反転" : undefined}
      style={{
        width: 22,
        height: 22,
        flex: "0 0 auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 6,
        fontSize: 12,
        fontWeight: 700,
        color: col,
        background: col + "1F",
        cursor: clickable ? "pointer" : "default",
        animation: status === "running" ? "tv-pulse 1s ease-in-out infinite" : undefined,
      }}
    >
      {glyph}
    </span>
  );
}

function ScenarioCard({
  sc,
  busy, // この実行中はカード単位の操作を不可に
  ran,
  onRun,
  onToggleStep,
  onToggleScenario,
  onReset,
}: {
  sc: ScenarioRun;
  busy: boolean;
  ran: boolean;
  onRun: () => void;
  onToggleStep: (stepIndex: number) => void;
  onToggleScenario: () => void;
  onReset: () => void;
}) {
  const status = scenarioStatus(sc.steps);
  const col = scenarioStatusColor(status);
  const isRunning = status === "running";

  return (
    <div
      style={{
        flex: "0 0 auto",
        borderRadius: 10,
        border: `1px solid ${isRunning ? col + "66" : "rgba(20,20,35,0.08)"}`,
        background: "rgba(255,255,255,0.55)",
        boxShadow: isRunning
          ? `0 0 0 1px ${col}33, 0 2px 8px rgba(20,20,35,0.06)`
          : "0 1px 2px rgba(20,20,35,0.04)",
        overflow: "hidden",
      }}
    >
      {/* card header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 10px",
          borderBottom: "1px solid rgba(20,20,35,0.06)",
          background: "rgba(255,255,255,0.35)",
        }}
      >
        <StatusBox status={status} clickable={ran && !busy} onClick={onToggleScenario} />
        <span
          style={{
            fontSize: 13,
            fontWeight: 600,
            color: "#1A1A22",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minWidth: 0,
            flex: 1,
          }}
        >
          {sc.outline && (
            <span
              style={{
                fontSize: 9,
                fontFamily: "'JetBrains Mono',monospace",
                color: "#71717A",
                marginRight: 6,
              }}
            >
              OUTLINE
            </span>
          )}
          {sc.name}
        </span>
        <span
          style={{
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 10,
            fontWeight: 700,
            padding: "1px 6px",
            borderRadius: 4,
            color: col,
            background: col + "1F",
            flex: "0 0 auto",
          }}
        >
          {STATUS_LABEL[status]}
        </span>
        {ran && !busy && (
          <button
            onClick={onReset}
            aria-label="リセット"
            title="未実行に戻す"
            style={{
              background: "transparent",
              border: "1px solid rgba(20,20,35,0.12)",
              color: "#71717A",
              borderRadius: 6,
              padding: "3px 5px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              flex: "0 0 auto",
            }}
          >
            <RotateCcw size={12} />
          </button>
        )}
        <button
          onClick={onRun}
          disabled={busy}
          style={{
            background: isRunning ? "rgba(20,20,35,0.06)" : "#1A1A22",
            border: "1px solid #1A1A22",
            borderColor: isRunning ? "rgba(20,20,35,0.06)" : "#1A1A22",
            color: isRunning ? "#9A9AA4" : "#FFFFFF",
            fontSize: 12,
            fontWeight: 600,
            padding: "4px 12px",
            borderRadius: 7,
            cursor: busy ? "default" : "pointer",
            opacity: busy && !isRunning ? 0.4 : 1,
            flex: "0 0 auto",
            boxShadow: busy ? undefined : "0 1px 3px rgba(20,20,35,0.2)",
          }}
        >
          {isRunning ? "実行中…" : "▶ Run"}
        </button>
      </div>

      {/* steps */}
      <div style={{ padding: "6px 0" }}>
        {sc.steps.length === 0 && (
          <div style={{ padding: "4px 16px", fontSize: 12, color: "#9A9AA4" }}>
            ステップがありません
          </div>
        )}
        {sc.steps.map((st, i) => {
          const showBgDivider = sc.bgCount > 0 && i === sc.bgCount;
          return (
            <div key={i}>
              {showBgDivider && (
                <div
                  style={{
                    margin: "4px 16px",
                    borderTop: "1px dashed rgba(20,20,35,0.12)",
                  }}
                />
              )}
              <div
                onClick={() => ran && !busy && onToggleStep(i)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "3px 16px",
                  cursor: ran && !busy ? "pointer" : "default",
                  background: st.status === "running" ? "rgba(20,20,35,0.05)" : undefined,
                  opacity: st.fromBackground ? 0.62 : 1,
                }}
              >
                <StepDot status={st.status} />
                <span
                  style={{
                    width: 44,
                    flex: "0 0 auto",
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 12,
                    fontWeight: 600,
                    color: kwColor(st.keyword),
                  }}
                >
                  {st.keyword}
                </span>
                <span
                  style={{
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 12,
                    color:
                      st.status === "fail"
                        ? "#DC2626"
                        : st.status === "pending"
                          ? "#A0A0AC"
                          : "#3A3A44",
                    minWidth: 0,
                  }}
                >
                  {st.text}
                </span>
                {st.fromBackground && (
                  <span
                    style={{
                      fontSize: 9,
                      fontFamily: "'JetBrains Mono',monospace",
                      color: "#9A9AA4",
                      flex: "0 0 auto",
                    }}
                  >
                    Background
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TestRunner({
  scenarios,
  runningId,
  ranIds,
  signature,
  onRunAll,
  onRunScenario,
  onToggleStep,
  onToggleScenario,
  onResetScenario,
}: Props) {
  const busy = runningId !== null;
  const statuses = scenarios.map((s) => scenarioStatus(s.steps));
  const total = scenarios.length;
  const passed = statuses.filter((s) => s === "pass").length;
  const allPassed = total > 0 && passed === total;

  const runAllStyle: CSSProperties = busy
    ? {
        background: "rgba(20,20,35,0.06)",
        border: "1px solid rgba(20,20,35,0.06)",
        color: "#9A9AA4",
        fontSize: 12,
        fontWeight: 600,
        padding: "6px 14px",
        borderRadius: 8,
        cursor: "default",
      }
    : {
        background: "#1A1A22",
        border: "1px solid #1A1A22",
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: 600,
        padding: "6px 14px",
        borderRadius: 8,
        cursor: "pointer",
        boxShadow: "0 2px 8px rgba(20,20,35,0.22)",
      };

  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        width: "100%",
        background: "transparent",
      }}
    >
      {/* top bar: run all + dot strip + N/M passed */}
      <div
        style={{
          position: "relative",
          padding: "10px 16px",
          display: "flex",
          alignItems: "center",
          gap: 14,
          borderBottom: "1px solid rgba(20,20,35,0.07)",
          flex: "0 0 auto",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#22C55E",
            transition: "opacity 0.3s ease",
            opacity: signature && allPassed ? 0.12 : 0,
            pointerEvents: "none",
          }}
        />
        <button onClick={onRunAll} style={{ ...runAllStyle, position: "relative" }}>
          {runningId === "__all__" ? "実行中…" : "▶ Run all"}
        </button>
        <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 4 }}>
          {statuses.map((s, i) => (
            <span
              key={i}
              title={scenarios[i].name}
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: scenarioStatusColor(s),
                animation: s === "running" ? "tv-pulse 1s ease-in-out infinite" : undefined,
              }}
            />
          ))}
        </div>
        <span style={{ position: "relative", fontSize: 12, color: "#52525E", fontWeight: 600 }}>
          {passed}/{total} passed
        </span>
        {allPassed && signature && (
          <span
            style={{
              position: "relative",
              marginLeft: "auto",
              fontSize: 13,
              color: "#16A34A",
              fontWeight: 700,
              animation: "tv-fade 0.5s ease",
            }}
          >
            ✓ All passed
          </span>
        )}
        {!allPassed && (
          <span
            style={{ position: "relative", marginLeft: "auto", fontSize: 12, color: "#9A9AA4" }}
          >
            R=全実行
          </span>
        )}
      </div>

      {/* scenario cards */}
      <div
        style={{
          flex: 1,
          overflow: "auto",
          padding: "12px 16px",
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          alignItems: "start",
          gap: 12,
        }}
      >
        {total === 0 && (
          <div style={{ padding: "8px 0", fontSize: 13, color: "#9A9AA4" }}>
            シナリオがありません。Gherkin タブで Scenario を追加してください。
          </div>
        )}
        {scenarios.map((sc) => (
          <ScenarioCard
            key={sc.id}
            sc={sc}
            busy={busy}
            ran={!!ranIds[sc.id]}
            onRun={() => onRunScenario(sc.id)}
            onToggleStep={(idx) => onToggleStep(sc.id, idx)}
            onToggleScenario={() => onToggleScenario(sc.id)}
            onReset={() => onResetScenario(sc.id)}
          />
        ))}
      </div>
    </div>
  );
}
