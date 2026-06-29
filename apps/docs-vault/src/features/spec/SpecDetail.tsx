import { ArrowLeft, FileText, GitBranch } from "lucide-react";
import type { Spec } from "../../types";
import { cx } from "../../utils/theme";
import { MarkdownView } from "../markdown";
import { FlowView } from "../flow";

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
      <header className="border-b border-app-border bg-app-surface px-4 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-app-muted">
              {spec.category}
            </div>
            <h2 className="mt-1 truncate text-base font-semibold text-app-text">{spec.title}</h2>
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
          <MarkdownView text={spec.content} />
        </main>
      ) : (
        <FlowView spec={spec} updateSpec={updateSpec} />
      )}
    </div>
  );
}
