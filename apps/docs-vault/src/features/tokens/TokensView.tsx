import { tokens } from "@specvault/design-system/tokens";

export function TokensView() {
  return (
    <div className="flex-1 overflow-auto p-6">
      <div className="mb-6">
        <div className="font-mono text-xs uppercase tracking-[0.14em] text-app-muted">
          Design Tokens
        </div>
        <h2 className="mt-2 text-xl font-semibold text-app-text">SpecVault Design System</h2>
        <p className="mt-1 font-mono text-sm text-app-muted">
          root の @specvault/design-system が唯一の正。全プロダクト共通のトークンを表示しています。
        </p>
      </div>
      <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(tokens).map(([key, value]) => {
          const isColor =
            value.startsWith("#") || value.startsWith("rgb") || value.startsWith("hsl");
          return (
            <div
              key={key}
              className="flex items-center justify-between gap-4 rounded-app-sm border border-app-border bg-app-card px-3 py-2"
            >
              <span className="font-mono text-xs text-app-muted">{key}</span>
              <span className="flex min-w-0 items-center gap-2">
                {isColor && (
                  <span
                    className="h-4 w-4 shrink-0 rounded border border-app-border"
                    style={{ background: value }}
                  />
                )}
                <span className="truncate font-mono text-xs text-app-dim">{value}</span>
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
