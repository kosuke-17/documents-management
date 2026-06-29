import { statuses } from "../../constants";
import type { Spec } from "../../types";
import { cx } from "../../utils/theme";

export function SpecList({
  specs,
  selectedSpecId,
  onSelect,
}: {
  specs: Spec[];
  selectedSpecId: string | null;
  onSelect: (specId: string) => void;
}) {
  if (!specs.length) {
    return (
      <div className="px-3 py-8 text-center font-mono text-xs text-app-dim">
        該当する仕様書がありません
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {specs.map((spec) => {
        const active = selectedSpecId === spec.id;
        const status = statuses[spec.status];
        return (
          <button
            key={spec.id}
            className={cx(
              "w-full rounded-app-sm border px-2.5 py-2 text-left transition",
              active
                ? "border-app-accent/40 bg-app-accent-soft shadow-active"
                : "border-transparent hover:border-app-border hover:bg-app-card",
            )}
            onClick={() => onSelect(spec.id)}
          >
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ background: status.color }}
              />
              <span
                className={cx(
                  "min-w-0 truncate text-[0.78rem] font-semibold",
                  active ? "text-app-accent-text" : "text-app-text",
                )}
              >
                {spec.title}
              </span>
            </div>
            <div className="mt-1 flex items-center gap-2 pl-3.5 font-mono text-[0.62rem] text-app-dim">
              <span className="truncate">{spec.category}</span>
              {spec.usecases.length > 0 && (
                <span className="text-app-accent-text">flow {spec.usecases.length}</span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
