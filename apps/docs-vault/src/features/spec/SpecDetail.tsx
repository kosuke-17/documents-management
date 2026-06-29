import { ArrowLeft } from "lucide-react";
import { statuses } from "../../constants";
import type { Spec } from "../../types";
import { c, tabStyle } from "../../ui/glass";
import { MarkdownView, parseCardItems, splitSections } from "../markdown";
import { FlowView } from "../flow";

export type Tab = "content" | "flow";

/** 概要ファーストの俯瞰バンド。箇条書きセクションの件数 + ステータス + 更新日を一目で示す。 */
function SpecSummary({ spec }: { spec: Spec }) {
  const counts = splitSections(spec.content)
    .sections.map((section) => ({
      heading: section.heading,
      n: parseCardItems(section.bodyLines)?.length ?? 0,
    }))
    .filter((item) => item.n > 0);
  const status = statuses[spec.status];

  return (
    <div className="mx-auto mb-4 max-w-5xl">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-app border border-app-border bg-app-card px-4 py-3">
        {counts.map((item) => (
          <span key={item.heading} className="flex items-baseline gap-1.5 text-sm text-app-muted">
            {item.heading}
            <span className="font-mono text-base font-semibold text-app-text">{item.n}</span>
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ background: status.color }} />
          <span className="font-mono text-xs font-semibold" style={{ color: status.color }}>
            {status.label}
          </span>
        </span>
        <span className="font-mono text-xs text-app-dim">更新 {spec.updatedAt}</span>
      </div>
    </div>
  );
}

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
            <SpecSummary spec={spec} />
            <MarkdownView key={spec.id} text={spec.content} />
          </div>
        ) : (
          <FlowView spec={spec} updateSpec={updateSpec} />
        )}
      </div>
    </div>
  );
}
