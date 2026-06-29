import { ArrowLeft } from "lucide-react";
import type { Spec } from "../../types";
import { c, tabStyle } from "../../ui/glass";
import { MarkdownView } from "../markdown";
import { FlowView } from "../flow";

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
        <div style={{ display: "flex", gap: 20, marginTop: 12 }}>
          <button onClick={() => setActiveTab("content")} style={tabStyle(activeTab === "content")}>
            仕様書
          </button>
          <button onClick={() => setActiveTab("flow")} style={tabStyle(activeTab === "flow")}>
            フロー ({spec.usecases.length})
          </button>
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
