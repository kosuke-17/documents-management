import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { Tag } from "lucide-react";
import { OnboardingSettings } from "@specificationvault/onboarding";
import { scenarioStatusColor } from "../../constants";
import type { Project, TestCase } from "../../types";
import { getScenarios } from "./gherkinParser";

/** タグアイコン。ホバーで body へポータル描画したツールチップにタグ一覧を表示。 */
function TagBadge({ tags }: { tags: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  if (tags.length === 0) return null;
  const show = () => {
    const r = ref.current?.getBoundingClientRect();
    if (r) setPos({ x: r.left + r.width / 2, y: r.bottom + 6 });
  };
  return (
    <span
      ref={ref}
      onMouseEnter={show}
      onMouseLeave={() => setPos(null)}
      style={{ display: "inline-flex", alignItems: "center" }}
    >
      <Tag size={13} color="#9A9AA4" />
      {pos &&
        createPortal(
          <div
            style={{
              position: "fixed",
              left: pos.x,
              top: pos.y,
              transform: "translateX(-50%)",
              zIndex: 1000,
              display: "flex",
              flexWrap: "wrap",
              gap: 4,
              maxWidth: 240,
              padding: "6px 8px",
              background: "rgba(255,255,255,0.98)",
              border: "1px solid rgba(20,20,35,0.12)",
              borderRadius: 8,
              boxShadow: "0 8px 20px rgba(20,20,35,0.18)",
              pointerEvents: "none",
            }}
          >
            {tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: 10,
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  background: "rgba(20,20,35,0.05)",
                  padding: "2px 6px",
                  borderRadius: 4,
                  whiteSpace: "nowrap",
                }}
              >
                #{t}
              </span>
            ))}
          </div>,
          document.body,
        )}
    </span>
  );
}

// チェック状態からカードのステータスを導出（完了 / 実行中 / 未実行）
function caseStatus(c: TestCase): {
  label: string;
  color: string;
  none: boolean;
} {
  const scs = getScenarios(c.gherkin).filter((s) => s.steps.length + s.background.length > 0);
  const total = scs.length;
  const checked = new Set(c.checkedIds ?? []);
  const done = scs.filter((s) => checked.has(s.id)).length;
  if (total > 0 && done === total) {
    return { label: "完了", color: scenarioStatusColor("pass"), none: false };
  }
  if (done > 0) {
    return {
      label: "実行中",
      color: scenarioStatusColor("partial"),
      none: false,
    };
  }
  return { label: "未実行", color: "var(--text-dim)", none: true };
}

type Props = {
  projects: Project[];
  projectId: string;
  onProject: (id: string) => void;
  query: string;
  onQuery: (q: string) => void;
  cases: TestCase[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  isMobile?: boolean;
};

const inputStyle: CSSProperties = {
  width: "100%",
  background: "var(--bg-surface)",
  border: "1px solid rgba(20,20,35,0.10)",
  color: "var(--text)",
  fontSize: 12,
  padding: "6px 8px",
  borderRadius: 8,
  outline: "none",
  boxShadow: "0 1px 2px rgba(20,20,35,0.04)",
};

export function TestCaseList({
  projects,
  projectId,
  onProject,
  query,
  onQuery,
  cases,
  selectedId,
  onSelect,
  onNew,
  isMobile = false,
}: Props) {
  return (
    <div
      className="glass"
      style={{
        width: isMobile ? "100%" : 220,
        flex: isMobile ? "1 1 auto" : "0 0 220px",
        borderRadius: 12,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.85)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <div
        style={{
          padding: "16px 12px 8px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 4,
            background: "var(--accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 700,
            color: "#FFFFFF",
            boxShadow: "0 2px 4px rgba(20,20,35,0.28)",
          }}
        >
          V
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>Testcases</div>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <select
          data-tour="project"
          value={projectId}
          onChange={(e) => onProject(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          {/* 別アプリからの直リンク等で、未知の projectId が選択されている場合に
              ラベルが別プロジェクトに化けないよう合成オプションを足す。 */}
          {!projects.some((p) => p.id === projectId) && (
            <option value={projectId}>{projectId}</option>
          )}
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <input
          data-tour="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="検索..."
          style={inputStyle}
        />
      </div>

      <div
        data-tour="list"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "0 8px 8px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        {cases.map((c) => {
          const st = caseStatus(c);
          const col = st.color;
          const sel = c.documentId === selectedId;
          return (
            <div
              key={c.documentId}
              onClick={() => onSelect(c.documentId)}
              style={{
                position: "relative",
                zIndex: sel ? 1 : 0,
                padding: "8px 12px",
                borderRadius: 8,
                cursor: "pointer",
                transformOrigin: "center",
                transform: sel ? "scale(1.025)" : "scale(1)",
                opacity: sel ? 1 : 0.72,
                transition:
                  "transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease, opacity 0.16s ease",
                border: sel ? "1px solid rgba(255,255,255,0.95)" : "1px solid rgba(20,20,35,0.05)",
                background: sel ? "var(--bg-elevated)" : "var(--bg-card)",
                boxShadow: sel
                  ? "0 0 0 1px rgba(20,20,35,0.08), 0 8px 18px rgba(20,20,35,0.13), 0 2px 5px rgba(20,20,35,0.07), inset 0 1px 0 rgba(255,255,255,0.95)"
                  : "0 1px 2px rgba(20,20,35,0.03)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 8,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      flex: "0 0 auto",
                      background: col,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: sel ? 700 : 600,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {c.title}
                  </span>
                </div>
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    flex: "0 0 auto",
                  }}
                >
                  <TagBadge tags={c.tags} />
                </span>
              </div>
            </div>
          );
        })}
        {cases.length === 0 && (
          <div style={{ padding: "12px 8px", fontSize: 12, color: "#9A9AA4" }}>
            該当するテストケースがありません
          </div>
        )}
      </div>

      <div
        style={{
          padding: "8px 12px",
          borderTop: "1px solid rgba(20,20,35,0.07)",
        }}
      >
        <button
          data-tour="new"
          onClick={onNew}
          style={{
            width: "100%",
            background: "transparent",
            border: "1px dashed rgba(20,20,35,0.16)",
            color: "var(--text-dim)",
            fontSize: 12,
            padding: "8px 12px",
            borderRadius: 8,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            transition: "all 0.12s",
          }}
        >
          <span>+ 新規テストケース</span>
          <span style={{ color: "#B6B6BE" }}>N</span>
        </button>
      </div>

      <div data-tour="settings">
        <OnboardingSettings />
      </div>
    </div>
  );
}
