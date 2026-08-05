import { useEffect, useState } from "react";
import { nodeTypes } from "../../constants";
import type { FlowNode } from "../../types";

export function NodePanel({
  node,
  specificationUrl,
  editMode,
  onUpdate,
}: {
  node: FlowNode;
  specificationUrl?: string;
  editMode: boolean;
  onUpdate: (node: FlowNode) => void;
}) {
  const [draft, setDraft] = useState(node);

  useEffect(() => setDraft(node), [node]);

  // 画面ノードの対応URL（個別指定が無ければ Specification の url を使う）
  const effectiveUrl = node.type === "screen" ? (node.url ?? specificationUrl) : undefined;

  return (
    <aside className="glass hidden w-72 shrink-0 border-l border-app-border md:flex md:flex-col">
      <div className="border-b border-app-border px-4 py-3">
        <div className="font-mono text-[0.68rem] uppercase tracking-wider text-app-muted">
          {nodeTypes[node.type].label}
        </div>
        <div className="mt-1 text-sm font-semibold text-app-text">{node.label}</div>
      </div>
      <div className="flex-1 overflow-auto p-4">
        {editMode ? (
          <div className="space-y-3">
            <label className="block">
              <span className="mb-1 block font-mono text-[0.68rem] text-app-muted">ラベル</span>
              <input
                className="w-full rounded-app-sm border border-app-border bg-app-bg px-3 py-2 text-sm text-app-text outline-none focus:border-app-accent"
                value={draft.label}
                onChange={(event) => setDraft({ ...draft, label: event.target.value })}
              />
            </label>
            <label className="block">
              <span className="mb-1 block font-mono text-[0.68rem] text-app-muted">説明</span>
              <textarea
                className="min-h-28 w-full resize-y rounded-app-sm border border-app-border bg-app-bg px-3 py-2 text-sm leading-6 text-app-text outline-none focus:border-app-accent"
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
              />
            </label>
            {draft.type === "screen" && (
              <label className="block">
                <span className="mb-1 block font-mono text-[0.68rem] text-app-muted">
                  対応URL{specificationUrl ? `（既定: ${specificationUrl}）` : ""}
                </span>
                <input
                  className="w-full rounded-app-sm border border-app-border bg-app-bg px-3 py-2 font-mono text-xs text-app-text outline-none focus:border-app-accent"
                  value={draft.url ?? ""}
                  placeholder={specificationUrl ?? "/path"}
                  onChange={(event) => setDraft({ ...draft, url: event.target.value })}
                />
              </label>
            )}
            <label className="block">
              <span className="mb-1 block font-mono text-[0.68rem] text-app-muted">画像URL</span>
              <input
                className="w-full rounded-app-sm border border-app-border bg-app-bg px-3 py-2 font-mono text-xs text-app-text outline-none focus:border-app-accent"
                value={draft.imageUrl ?? ""}
                onChange={(event) => setDraft({ ...draft, imageUrl: event.target.value })}
              />
            </label>
            <button
              className="w-full rounded-app-sm border border-app-accent/40 bg-app-accent-soft px-3 py-2 text-sm font-semibold text-app-accent-text"
              onClick={() => onUpdate(draft)}
            >
              保存
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {effectiveUrl && (
              <div>
                <div className="mb-1 font-mono text-[0.68rem] uppercase tracking-wider text-app-muted">
                  対応URL
                </div>
                <code className="block break-all rounded-app-sm border border-app-border bg-app-bg px-2 py-1 font-mono text-xs text-app-accent-text">
                  {effectiveUrl}
                </code>
              </div>
            )}
            <p className="text-sm leading-7 text-app-muted">{node.description || "説明なし"}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
