import { ArrowLeft, CheckCircle2, Code2, FileText, GitBranch } from "lucide-react";
import type { Spec } from "../../types";
import { cx } from "../../utils/theme";
import { MarkdownView } from "../markdown";
import { FlowView } from "../flow";

function CodeRefsPanel({ spec }: { spec: Spec }) {
  if (!spec.codeRefs?.length) return null;
  return (
    <div className="mb-5 rounded-app-sm border border-app-border bg-app-card px-3 py-2.5">
      <div className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-app-muted">
        <Code2 size={12} />
        コード参照
      </div>
      <ul className="mt-2 space-y-1">
        {spec.codeRefs.map((ref) => (
          <li key={ref.path} className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs">
            <span className="text-app-accent-text">{ref.path}</span>
            {ref.note ? <span className="text-app-muted">— {ref.note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export type Tab = "content" | "flow";

export function SpecDetail({
  spec,
  activeTab,
  setActiveTab,
  updateSpec,
  onClose,
}: {
  spec: Spec;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  updateSpec: (spec: Spec) => void;
  onClose: () => void;
}) {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <header className="glass border-b border-app-border px-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-app-muted">
              {spec.category}
            </div>
            <h2 className="mt-1 truncate text-base font-semibold text-app-text">{spec.title}</h2>
            {spec.source ? (
              <div
                className="mt-1 inline-flex items-center gap-1 font-mono text-[0.64rem] text-app-muted"
                title={`commit ${spec.source.commit}`}
              >
                <CheckCircle2 size={12} className="text-app-accent-text" />
                検証済み {spec.source.commit.slice(0, 7)} · {spec.source.verifiedAt}
              </div>
            ) : null}
          </div>
          <button
            className="inline-flex shrink-0 items-center gap-1 rounded-app-sm border border-app-border px-3 py-1.5 font-mono text-xs text-app-muted hover:text-app-accent-text"
            onClick={onClose}
          >
            <ArrowLeft size={14} />
            一覧
          </button>
        </div>
        <div className="mt-3 flex">
          <button
            className={cx(
              "inline-flex items-center gap-1 border-b-2 px-3 py-2 text-sm",
              activeTab === "content"
                ? "border-app-accent text-app-accent-text"
                : "border-transparent text-app-muted",
            )}
            onClick={() => setActiveTab("content")}
          >
            <FileText size={15} />
            仕様書
          </button>
          <button
            className={cx(
              "inline-flex items-center gap-1 border-b-2 px-3 py-2 text-sm",
              activeTab === "flow"
                ? "border-app-accent text-app-accent-text"
                : "border-transparent text-app-muted",
            )}
            onClick={() => setActiveTab("flow")}
          >
            <GitBranch size={15} />
            フロー ({spec.usecases.length})
          </button>
        </div>
      </header>
      {activeTab === "content" ? (
        <main className="flex-1 overflow-auto px-4 py-5">
          <CodeRefsPanel spec={spec} />
          <MarkdownView text={spec.content} />
        </main>
      ) : (
        <FlowView spec={spec} updateSpec={updateSpec} />
      )}
    </div>
  );
}
