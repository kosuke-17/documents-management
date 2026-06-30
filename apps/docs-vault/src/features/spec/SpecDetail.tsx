import { ArrowLeft, FlaskConical } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { statuses } from "../../constants";
import type { Spec } from "../../types";
import { c, tabStyle } from "../../ui/glass";
import { MarkdownView, splitSections } from "../markdown";
import { FlowView } from "../flow";
import { ScreenInfo } from "./ScreenInfo";

const MONO = "'JetBrains Mono',monospace";

// 対応する test-vault（テスト）アプリのオリジン。dev/preview とも固定ポート。
const TEST_VAULT_ORIGIN = "http://127.0.0.1:5174";

// spec.id から test-vault のテストケースURL（basename "/test" 配下の /:product/:shortId）を組み立てる。
const testVaultUrl = (spec: Spec) => {
  const shortId = spec.id.startsWith(`${spec.productId}-`)
    ? spec.id.slice(spec.productId.length + 1)
    : spec.id;
  return `${TEST_VAULT_ORIGIN}/test/${spec.productId}/${shortId}`;
};

export type Tab = "content" | "flow";

export function SpecDetail({
  spec,
  activeTab,
  setActiveTab,
  updateSpec,
  onBack,
  isMobile,
}: {
  spec: Spec;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  updateSpec: (spec: Spec) => void;
  onBack?: () => void;
  isMobile?: boolean;
}) {
  const status = statuses[spec.status];

  // アコーディオンの開閉状態を概要セクションの「すべて展開」操作と共有するため親で保持する。
  const sections = useMemo(() => splitSections(spec.content).sections, [spec.content]);
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  // spec 切替時は「概要のみ開く」へリセット。
  useEffect(() => setOpen(new Set([0])), [spec.id]);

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
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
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
          {!isMobile && (
            <span
              style={{
                fontSize: 10,
                fontFamily: "'JetBrains Mono',monospace",
                color: c.dim,
                whiteSpace: "nowrap",
              }}
            >
              カテゴリ {spec.category}
            </span>
          )}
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
            <button onClick={() => setActiveTab("flow")} style={tabStyle(activeTab === "flow")}>
              フロー ({spec.usecases.length})
            </button>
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
            <a
              href={testVaultUrl(spec)}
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
                更新 {spec.updatedAt}
              </span>
            )}
          </div>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        {activeTab === "content" ? (
          <div
            style={{
              flex: 1,
              minWidth: 0,
              overflow: "auto",
              padding: "20px 16px",
            }}
          >
            <ScreenInfo url={spec.url} queryParams={spec.queryParams} isMobile={isMobile} />
            <MarkdownView
              text={spec.content}
              open={open}
              onToggle={toggleSection}
              allOpen={allOpen}
              onToggleAll={toggleAll}
            />
          </div>
        ) : (
          <FlowView spec={spec} updateSpec={updateSpec} />
        )}
      </div>
    </div>
  );
}
