import { ArrowLeft } from "lucide-react";
import { statuses } from "../../constants";
import type { Spec } from "../../types";
import { c, tabStyle } from "../../ui/glass";
import { MarkdownView } from "../markdown";
import { FlowView } from "../flow";

const MONO = "'JetBrains Mono',monospace";

export type Tab = "content" | "flow";

export function SpecDetail({
  spec,
  activeTab,
  setActiveTab,
  updateSpec,
  onBack,
}: {
  spec: Spec;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  updateSpec: (spec: Spec) => void;
  onBack?: () => void;
}) {
  const status = statuses[spec.status];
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
                color: c.dim,
                cursor: "pointer",
                padding: 0,
              }}
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <div
            style={{
              flex: 1,
              minWidth: 0,
              color: c.ink,
              fontSize: 15,
              fontWeight: 600,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {spec.title}
          </div>
          <span
            style={{
              fontSize: 10,
              fontFamily: "'JetBrains Mono',monospace",
              color: c.dim,
              whiteSpace: "nowrap",
            }}
          >
            {spec.category}
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginTop: 12,
          }}
        >
          <div style={{ display: "flex", gap: 20 }}>
            <button
              onClick={() => setActiveTab("content")}
              style={tabStyle(activeTab === "content")}
            >
              仕様書
            </button>
            <button onClick={() => setActiveTab("flow")} style={tabStyle(activeTab === "flow")}>
              フロー ({spec.usecases.length})
            </button>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingBottom: 8,
              flex: "0 0 auto",
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span
                style={{ width: 7, height: 7, borderRadius: "50%", background: status.color }}
              />
              <span
                style={{ fontFamily: MONO, fontSize: 10, fontWeight: 700, color: status.color }}
              >
                {status.label}
              </span>
            </span>
            <span style={{ fontFamily: MONO, fontSize: 10, color: c.dim }}>
              更新 {spec.updatedAt}
            </span>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        {activeTab === "content" ? (
          <div style={{ flex: 1, minWidth: 0, overflow: "auto", padding: "20px 16px" }}>
            <MarkdownView key={spec.id} text={spec.content} />
          </div>
        ) : (
          <FlowView spec={spec} updateSpec={updateSpec} />
        )}
      </div>
    </div>
  );
}
