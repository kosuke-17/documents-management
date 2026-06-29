import { statuses } from "../../constants";
import type { Spec } from "../../types";
import { cx } from "../../utils/theme";

export function MobileSpecCards({
  specs,
  selectedSpecId,
  onSelect,
}: {
  specs: Spec[];
  selectedSpecId: string | null;
  onSelect: (specId: string) => void;
}) {
  return (
    <div className="space-y-3">
      {specs.map((spec) => {
        const active = selectedSpecId === spec.id;
        const status = statuses[spec.status];
        return (
          <button
            key={spec.id}
            className={cx(
              "w-full rounded-app border p-4 text-left",
              active ? "border-app-accent/50 bg-app-accent-soft" : "border-app-border bg-app-card",
            )}
            onClick={() => onSelect(spec.id)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-app-text">{spec.title}</div>
                <div className="mt-1 font-mono text-[0.68rem] text-app-muted">{spec.category}</div>
              </div>
              <div
                className="flex shrink-0 items-center gap-1 font-mono text-[0.62rem]"
                style={{ color: status.color }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: status.color }} />
                {status.label}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {spec.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-app-tag px-2 py-0.5 font-mono text-[0.62rem] text-app-tag-text"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <div className="mt-3 flex justify-between font-mono text-[0.62rem] text-app-dim">
              <span>更新: {spec.updatedAt}</span>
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
