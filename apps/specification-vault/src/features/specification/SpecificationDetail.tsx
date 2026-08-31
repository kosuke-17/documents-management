import { ArrowLeft, CheckCircle2, Code2, FlaskConical } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { statuses } from "../../constants";

import type { Specification } from "../../types";
import type { FeatureDocument } from "../../documents";
import { c, tabStyle } from "../../ui/glass";
import { MarkdownView, splitSections } from "../markdown";
import { FlowView } from "../flow";
import { ScreenInfo } from "./ScreenInfo";

const MONO = "'JetBrains Mono',monospace";

// 対応するテストケースへのリンク。
//
// Specification と TestCase は project 内の同一番号空間を共有するため、
// 番号が一致しない（例 TAMUSITE-1 の仕様に対しテストは TAMUSITE-15）。
// specification-vault は testcase-vault のデータを持たないので相手の documentId を知り得ない。
// そこで「この仕様に対応するテスト」という**問い合わせ**を URL で表現し、
// 解決は specificationId を持つ testcase-vault 側に委ねる。
const testcaseVaultUrl = (specification: Specification) =>
  `/testcase/by-specification/${specification.documentId}`;

function CodeRefsPanel({ specification }: { specification: Specification }) {
  if (!specification.codeRefs?.length) return null;
  return (
    <div className="mb-5 rounded-app-sm border border-app-border bg-app-card px-3 py-2.5">
      <div className="flex items-center gap-1.5 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-app-muted">
        <Code2 size={12} />
        コード参照
      </div>
      <ul className="mt-2 space-y-1">
        {specification.codeRefs.map((ref) => (
          <li key={ref.path} className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs">
            <span className="text-app-accent-text">{ref.path}</span>
            {ref.note ? <span className="text-app-muted">— {ref.note}</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export type Tab = "content" | "gherkin" | "testcase" | "flow" | "aidlc";

function DocumentMarkdown({ document }: { document?: { content: string } }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  if (!document)
    return <div className="p-5 text-sm text-app-muted">この文書はまだ作成されていません。</div>;
  return (
    <main className="flex-1 overflow-auto px-4 py-5">
      <MarkdownView
        text={document.content}
        open={open}
        onToggle={(index) =>
          setOpen((current) => {
            const next = new Set(current);
            if (next.has(index)) next.delete(index);
            else next.add(index);
            return next;
          })
        }
      />
    </main>
  );
}

export function SpecificationDetail({
  specification,
  activeTab,
  setActiveTab,
  updateSpecification,
  onBack,
  isMobile,
  document,
}: {
  specification: Specification;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  updateSpecification: (specification: Specification) => void;
  onBack?: () => void;
  isMobile?: boolean;
  document?: FeatureDocument;
}) {
  const status = statuses[specification.status];

  // アコーディオンの開閉状態を概要セクションの「すべて展開」操作と共有するため親で保持する。
  const sections = useMemo(
    () => splitSections(specification.content).sections,
    [specification.content],
  );
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  // specification 切替時は「概要のみ開く」へリセット。
  useEffect(() => setOpen(new Set([0])), [specification.documentId]);

  const allOpen = sections.length > 0 && open.size === sections.length;
  const toggleSection = (index: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  const toggleAll = () => setOpen(allOpen ? new Set() : new Set(sections.map((_, index) => index)));

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <header className="glass border-b border-app-border px-4 pt-3">
        <div className="flex items-start gap-3">
          {onBack && (
            <button
              onClick={onBack}
              aria-label="戻る"
              className="mt-0.5 shrink-0 border-none bg-transparent p-0 text-app-dim transition-colors hover:text-app-accent-text"
            >
              <ArrowLeft size={18} />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[0.64rem] uppercase tracking-[0.14em] text-app-muted">
              {specification.category}
            </div>
            <h2 className="mt-1 truncate text-base font-semibold text-app-text">
              {specification.title}
            </h2>
            {specification.source ? (
              <div
                className="mt-1 inline-flex items-center gap-1 font-mono text-[0.64rem] text-app-muted"
                title={`commit ${specification.source.commit}`}
              >
                <CheckCircle2 size={12} className="text-app-accent-text" />
                検証済み {specification.source.commit.slice(0, 7)} ·{" "}
                {specification.source.verifiedAt}
              </div>
            ) : null}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            marginTop: 12,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 20 }}>
            <button
              onClick={() => setActiveTab("content")}
              style={tabStyle(activeTab === "content")}
            >
              仕様書
            </button>
            <button
              onClick={() => setActiveTab("gherkin")}
              style={tabStyle(activeTab === "gherkin")}
            >
              Gherkin
            </button>
            <button
              onClick={() => setActiveTab("testcase")}
              style={tabStyle(activeTab === "testcase")}
            >
              テスト
            </button>
            <button onClick={() => setActiveTab("flow")} style={tabStyle(activeTab === "flow")}>
              フロー ({specification.usecases.length})
            </button>
            {document?.aidlc.length ? (
              <button onClick={() => setActiveTab("aidlc")} style={tabStyle(activeTab === "aidlc")}>
                AI-DLC
              </button>
            ) : null}
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              justifyContent: "flex-end",
              gap: isMobile ? 8 : 10,
              paddingBottom: 8,
            }}
          >
            {activeTab === "content" && sections.length > 1 && (
              <button
                type="button"
                onClick={toggleAll}
                className="rounded-full border border-app-border bg-app-card px-3 py-1 text-xs font-medium text-app-muted transition-colors hover:text-app-accent-text"
              >
                {allOpen ? "すべて畳む" : "すべて展開"}
              </button>
            )}
            <a
              href={testcaseVaultUrl(specification)}
              title="対応するテストを開く"
              aria-label="対応するテストを開く"
              style={{ textDecoration: "none" }}
              className="inline-flex items-center gap-1 rounded-full border border-app-border bg-app-card px-3 py-1 text-xs font-medium text-app-muted transition-colors hover:text-app-accent-text"
            >
              <FlaskConical size={12} />
              {!isMobile && "テストを見る"}
            </a>
            <span
              style={{ display: "inline-flex", alignItems: "center", gap: 5 }}
              title={status.label}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  background: status.color,
                }}
              />
              {!isMobile && (
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    fontWeight: 700,
                    color: status.color,
                  }}
                >
                  {status.label}
                </span>
              )}
            </span>
            {!isMobile && (
              <span style={{ fontFamily: MONO, fontSize: 10, color: c.dim }}>
                更新 {specification.updatedAt}
              </span>
            )}
          </div>
        </div>
      </header>
      {activeTab === "content" ? (
        <main className="flex-1 overflow-auto px-4 py-5">
          <ScreenInfo
            url={specification.url}
            queryParams={specification.queryParams}
            isMobile={isMobile}
          />
          <CodeRefsPanel specification={specification} />
          <MarkdownView text={specification.content} open={open} onToggle={toggleSection} />
        </main>
      ) : activeTab === "gherkin" ? (
        <DocumentMarkdown document={document?.gherkin} />
      ) : activeTab === "testcase" ? (
        <DocumentMarkdown document={document?.testcase} />
      ) : activeTab === "aidlc" ? (
        <DocumentMarkdown document={document?.aidlc[0]} />
      ) : (
        <FlowView specification={specification} updateSpecification={updateSpecification} />
      )}
    </div>
  );
}
