import { Tag } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { OnboardingSettings } from "@specificationvault/onboarding";
import { statuses } from "../../constants";
import type { Project, ProjectId, Specification } from "../../types";
import { c, inputStyle, listPanelStyle } from "../../ui/glass";

const MONO = "'JetBrains Mono',monospace";

function TagBadge({ tags }: { tags: string[] }) {
  const [open, setOpen] = useState(false);
  // バッジの画面座標。ポップオーバーは body 直下へ portal して fixed 配置するため、
  // スクロールコンテナの overflow やカードの transform に閉じ込められずに表示できる。
  const badgeRef = useRef<HTMLSpanElement>(null);
  const [anchor, setAnchor] = useState<{ top: number; right: number } | null>(null);

  const show = () => {
    const r = badgeRef.current?.getBoundingClientRect();
    if (r) setAnchor({ top: r.top, right: r.right });
    setOpen(true);
  };
  const hide = () => setOpen(false);

  return (
    <div
      style={{ display: "inline-flex", flex: "0 0 auto" }}
      onMouseEnter={show}
      onMouseLeave={hide}
    >
      <span
        ref={badgeRef}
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
      {open &&
        anchor &&
        createPortal(
          <div
            style={{
              position: "fixed",
              // バッジの右上を基準に、右端を揃えて上方向へ出す。
              top: anchor.top - 6,
              left: anchor.right,
              transform: "translate(-100%, -100%)",
              zIndex: 1000,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "flex-end",
              gap: 4,
              maxWidth: 220,
              padding: 6,
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,0.7)",
              borderRadius: 6,
              boxShadow: "0 8px 24px rgba(20,20,35,0.15)",
              pointerEvents: "none",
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
          </div>,
          document.body,
        )}
    </div>
  );
}

type Props = {
  projects: Project[];
  activeProjectId: ProjectId;
  onProject: (id: ProjectId) => void;
  search: string;
  onSearch: (q: string) => void;
  specifications: Specification[];
  selectedSpecificationId: string | null;
  onSelect: (id: string) => void;
  isMobile?: boolean;
};

export function SpecificationList({
  projects,
  activeProjectId,
  onProject,
  search,
  onSearch,
  specifications,
  selectedSpecificationId,
  onSelect,
  isMobile = false,
}: Props) {
  return (
    <div style={listPanelStyle(isMobile)}>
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
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-0.01em" }}>
          Specifications
        </div>
      </div>

      <div style={{ padding: "0 12px 8px" }}>
        <select
          data-tour="project"
          value={activeProjectId}
          onChange={(e) => onProject(e.target.value as ProjectId)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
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
          value={search}
          onChange={(e) => onSearch(e.target.value)}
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
        {specifications.map((specification) => {
          const status = statuses[specification.status];
          const sel = specification.documentId === selectedSpecificationId;
          return (
            <div
              key={specification.documentId}
              onClick={() => onSelect(specification.documentId)}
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
                    {specification.title}
                  </span>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: MONO,
                    fontSize: 10,
                    color: c.dim,
                  }}
                >
                  {specification.tags.length > 0 && <TagBadge tags={specification.tags} />}
                </div>
              </div>
            </div>
          );
        })}
        {specifications.length === 0 && (
          <div style={{ padding: "12px 8px", fontSize: 12, color: c.faint }}>
            該当する仕様書がありません
          </div>
        )}
      </div>

      <div data-tour="settings">
        <OnboardingSettings />
      </div>
    </div>
  );
}
