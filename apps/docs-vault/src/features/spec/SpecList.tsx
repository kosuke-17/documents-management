import { Tag } from "lucide-react";
import { useState } from "react";
import { statuses } from "../../constants";
import type { Product, ProductId, Spec } from "../../types";
import { c, inputStyle, listPanelStyle } from "../../ui/glass";

const MONO = "'JetBrains Mono',monospace";

function TagBadge({ tags }: { tags: string[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{ position: "relative", display: "inline-flex", flex: "0 0 auto" }}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 4,
          fontSize: 10,
          fontFamily: MONO,
          color: c.tagText,
          background: c.tagBg,
          padding: "2px 6px",
          borderRadius: 4,
          cursor: "default",
        }}
      >
        <Tag size={11} />
        {tags.length}
      </span>
      {open && (
        <div
          style={{
            position: "absolute",
            bottom: "calc(100% + 6px)",
            left: 0,
            zIndex: 10,
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            maxWidth: 220,
            padding: 6,
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.7)",
            borderRadius: 6,
            boxShadow: "0 8px 24px rgba(20,20,35,0.15)",
          }}
        >
          {tags.map((t) => (
            <span
              key={t}
              style={{
                fontSize: 10,
                fontFamily: MONO,
                color: c.tagText,
                whiteSpace: "nowrap",
              }}
            >
              #{t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

type Props = {
  products: Product[];
  activeProductId: ProductId;
  onProduct: (id: ProductId) => void;
  search: string;
  onSearch: (q: string) => void;
  specs: Spec[];
  selectedSpecId: string | null;
  onSelect: (id: string) => void;
  isMobile?: boolean;
};

export function SpecList({
  products,
  activeProductId,
  onProduct,
  search,
  onSearch,
  specs,
  selectedSpecId,
  onSelect,
  isMobile = false,
}: Props) {
  return (
    <div style={listPanelStyle(isMobile)}>
      <div style={{ padding: "16px 12px 8px", display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 4,
            background: c.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 10,
            fontWeight: 700,
            color: "#FFFFFF",
            boxShadow: "0 2px 4px rgba(20,20,35,0.28)",
          }}
        >
          S
        </div>
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>SpecVault</div>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <select
          value={activeProductId}
          onChange={(e) => onProduct(e.target.value as ProductId)}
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
          value={search}
          onChange={(e) => onSearch(e.target.value)}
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
        {specs.map((spec) => {
          const status = statuses[spec.status];
          const sel = spec.id === selectedSpecId;
          return (
            <div
              key={spec.id}
              onClick={() => onSelect(spec.id)}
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
                      background: status.color,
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
                    {spec.title}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 10,
                    fontWeight: 700,
                    padding: "1px 6px",
                    borderRadius: 4,
                    flex: "0 0 auto",
                    color: status.color,
                    background: `${status.color}1F`,
                  }}
                >
                  {status.label}
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 6,
                  fontFamily: MONO,
                  fontSize: 10,
                  color: c.dim,
                }}
              >
                <span
                  style={{
                    minWidth: 0,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {spec.category}
                </span>
                {spec.usecases.length > 0 && (
                  <span style={{ flex: "0 0 auto", color: c.ink }}>
                    flow {spec.usecases.length}
                  </span>
                )}
                {spec.tags.length > 0 && <TagBadge tags={spec.tags} />}
              </div>
            </div>
          );
        })}
        {specs.length === 0 && (
          <div style={{ padding: "12px 8px", fontSize: 12, color: c.faint }}>
            該当する仕様書がありません
          </div>
        )}
      </div>
    </div>
  );
}
