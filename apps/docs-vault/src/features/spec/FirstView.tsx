import { Search } from "lucide-react";
import type { Product } from "../../types";
import { cx } from "../../utils/theme";

export function FirstView({
  product,
  search,
  setSearch,
  tags,
  activeTag,
  setActiveTag,
  filteredCount,
}: {
  product: Product;
  search: string;
  setSearch: (value: string) => void;
  tags: string[];
  activeTag: string | null;
  setActiveTag: (tag: string | null) => void;
  filteredCount: number;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center overflow-auto bg-app-bg px-6 py-10 text-center">
      <div className="text-5xl leading-none">{product.icon}</div>
      <h1 className="mt-5 text-2xl font-bold text-app-text">{product.name}</h1>
      <p className="mt-2 font-mono text-sm text-app-muted">{product.description}</p>
      <div className="relative mt-7 w-full max-w-xl">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-app-muted" size={18} />
        <input
          className="w-full rounded-app border border-app-border bg-app-card py-4 pl-11 pr-4 text-base text-app-text outline-none shadow-active transition focus:border-app-accent"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="仕様書を検索..."
        />
      </div>
      <div className="mt-5 flex max-w-xl flex-wrap justify-center gap-2">
        {tags.map((tag) => (
          <button
            key={tag}
            className={cx(
              "rounded-full border px-3 py-1 font-mono text-xs",
              activeTag === tag
                ? "border-app-accent/50 bg-app-tag text-app-tag-text"
                : "border-app-border text-app-muted",
            )}
            onClick={() => setActiveTag(activeTag === tag ? null : tag)}
          >
            #{tag}
          </button>
        ))}
      </div>
      <p className="mt-6 font-mono text-xs text-app-dim">
        {filteredCount} 件の仕様書 - 左のリストから選択してください
      </p>
    </div>
  );
}
