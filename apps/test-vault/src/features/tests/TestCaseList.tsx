import type { CSSProperties } from "react";
import { runStatusColor } from "../../constants";
import type { Product, TestCase } from "../../types";

type Props = {
  products: Product[];
  productId: string;
  onProduct: (id: string) => void;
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
  background: "rgba(255,255,255,0.7)",
  border: "1px solid rgba(20,20,35,0.10)",
  color: "#1A1A22",
  fontSize: 12,
  padding: "6px 8px",
  borderRadius: 8,
  outline: "none",
  boxShadow: "0 1px 2px rgba(20,20,35,0.04)",
};

export function TestCaseList({
  products,
  productId,
  onProduct,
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
      style={{
        width: isMobile ? "100%" : 220,
        flex: isMobile ? "1 1 auto" : "0 0 220px",
        borderRadius: 12,
        overflow: "hidden",
        background: "rgba(255,255,255,0.55)",
        backdropFilter: "blur(24px) saturate(180%)",
        WebkitBackdropFilter: "blur(24px) saturate(180%)",
        border: "1px solid rgba(255,255,255,0.7)",
        boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.85)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        minHeight: 0,
      }}
    >
      <div style={{ padding: "16px 12px 8px", display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 4,
            background: "#1A1A22",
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
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>TestVault</div>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <select
          value={productId}
          onChange={(e) => onProduct(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <input
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder="検索..."
          style={inputStyle}
        />
      </div>

      <div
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
          const last = c.runs[0];
          const stat = last ? last.overallStatus : "none";
          const col = runStatusColor(stat);
          const sel = c.id === selectedId;
          return (
            <div
              key={c.id}
              onClick={() => onSelect(c.id)}
              style={{
                position: "relative",
                zIndex: sel ? 1 : 0,
                padding: "8px 12px",
                borderRadius: 8,
                cursor: "pointer",
                transformOrigin: "center",
                transform: sel ? "scale(1.025)" : "scale(1)",
                opacity: sel ? 1 : 0.62,
                transition:
                  "transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease, opacity 0.16s ease",
                border: sel ? "1px solid rgba(255,255,255,0.95)" : "1px solid rgba(20,20,35,0.05)",
                background: sel ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.5)",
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
                <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 0 }}>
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
                    fontFamily: "'JetBrains Mono',monospace",
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "1px 6px",
                    borderRadius: 4,
                    flex: "0 0 auto",
                    color: stat === "none" ? "#71717A" : col,
                    background: stat === "none" ? "rgba(20,20,35,0.05)" : col + "1F",
                  }}
                >
                  {stat === "none" ? "未実行" : stat.toUpperCase()}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
                {c.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 10,
                      fontFamily: "'JetBrains Mono',monospace",
                      color: "#52525E",
                      background: "rgba(20,20,35,0.05)",
                      padding: "2px 6px",
                      borderRadius: 4,
                    }}
                  >
                    #{t}
                  </span>
                ))}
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

      <div style={{ padding: "8px 12px", borderTop: "1px solid rgba(20,20,35,0.07)" }}>
        <button
          onClick={onNew}
          style={{
            width: "100%",
            background: "transparent",
            border: "1px dashed rgba(20,20,35,0.16)",
            color: "#71717A",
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
    </div>
  );
}
