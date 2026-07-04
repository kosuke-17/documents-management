import { kwColor, runStatusColor, statusColor } from "../../constants";
import type { ScenarioResult, StepResult, TestRun } from "../../types";

type Props = {
  runs: TestRun[];
  expanded: Record<string, boolean>;
  onToggle: (id: string) => void;
};

function StepDot({ status }: { status: StepResult["status"] }) {
  if (status === "fail") {
    return (
      <span
        style={{
          width: 12,
          flex: "0 0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: statusColor("fail"),
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
          fontSize: 12,
          lineHeight: 1,
        }}
      >
        ✕
      </span>
    );
  }
  return (
    <span
      style={{
        width: 8,
        height: 8,
        flex: "0 0 auto",
        borderRadius: "50%",
        background: status === "pass" ? statusColor("pass") : statusColor("pending"),
        margin: "0 2px",
      }}
    />
  );
}

function StepRow({ s }: { s: StepResult }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "2px 0",
        opacity: s.fromBackground ? 0.62 : 1,
      }}
    >
      <StepDot status={s.status} />
      <span
        style={{
          width: 44,
          flex: "0 0 auto",
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          fontWeight: 600,
          color: kwColor(s.keyword),
        }}
      >
        {s.keyword}
      </span>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: s.status === "fail" ? "var(--node-error)" : "var(--tag-text)",
        }}
      >
        {s.text}
      </span>
    </div>
  );
}

function ScenarioGroup({ sr }: { sr: ScenarioResult }) {
  const col = runStatusColor(sr.status);
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "2px 0" }}>
        <span
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: col,
            flex: "0 0 auto",
          }}
        />
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text)" }}>{sr.name}</span>
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 10,
            fontWeight: 700,
            color: col,
          }}
        >
          {sr.status.toUpperCase()}
        </span>
      </div>
      <div style={{ paddingLeft: 14 }}>
        {sr.stepResults.map((s, i) => (
          <StepRow key={i} s={s} />
        ))}
      </div>
    </div>
  );
}

function flatSteps(run: TestRun): StepResult[] {
  if (run.scenarioResults) return run.scenarioResults.flatMap((sr) => sr.stepResults);
  return run.stepResults ?? [];
}

function scopeLabel(run: TestRun): string {
  if (run.scope === "scenario" && run.scenarioResults?.length === 1) {
    return run.scenarioResults[0].name;
  }
  if (run.scenarioResults && run.scenarioResults.length > 0) {
    return `全${run.scenarioResults.length}シナリオ`;
  }
  return "実行";
}

export function TestRunHistory({ runs, expanded, onToggle }: Props) {
  if (runs.length === 0) {
    return (
      <div style={{ flex: 1, overflow: "auto", width: "100%" }}>
        <div style={{ padding: "20px 16px", color: "#9A9AA4", fontSize: 13 }}>
          まだ実行されていません。
          <span style={{ color: "var(--text-dim)", marginLeft: 4 }}>
            Gherkin タブのシナリオ「チェック」ボタンから開始できます。
          </span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, overflow: "auto", width: "100%", background: "transparent" }}>
      {runs.map((r) => {
        const col = runStatusColor(r.overallStatus);
        const isOpen = !!expanded[r.id];
        const steps = flatSteps(r);
        const pass = steps.filter((s) => s.status === "pass").length;
        const fail = steps.filter((s) => s.status === "fail").length;
        return (
          <div key={r.id} style={{ borderBottom: "1px solid rgba(20,20,35,0.07)" }}>
            <div
              onClick={() => onToggle(r.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "8px 16px",
                cursor: "pointer",
                transition: "background 0.12s",
                background: "var(--bg-card)",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--text-dim)",
                  width: 150,
                  flex: "0 0 auto",
                }}
              >
                {r.runAt}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 10,
                  fontWeight: 700,
                  padding: "1px 6px",
                  borderRadius: 4,
                  color: col,
                  background: col + "1F",
                  flex: "0 0 auto",
                }}
              >
                {r.overallStatus.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--text-muted)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  minWidth: 0,
                  flex: 1,
                }}
              >
                {scopeLabel(r)}
              </span>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: 11,
                  color: "var(--text-dim)",
                  flex: "0 0 auto",
                }}
              >
                {pass}/{fail}/{steps.length}
              </span>
              <span style={{ color: "#9A9AA4", fontSize: 12, flex: "0 0 auto" }}>
                {isOpen ? "▾" : "▸"}
              </span>
            </div>
            {isOpen && (
              <div style={{ padding: "6px 16px 8px 24px", background: "var(--bg-card)" }}>
                {r.scenarioResults
                  ? r.scenarioResults.map((sr) => <ScenarioGroup key={sr.id} sr={sr} />)
                  : steps.map((s, i) => <StepRow key={i} s={s} />)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
