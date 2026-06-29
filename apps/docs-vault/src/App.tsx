import { useMemo, useState } from "react";
import { ArrowLeft, Palette, PanelLeftClose, PanelLeftOpen, Search, X } from "lucide-react";
import { products, specs as initialSpecs } from "./loader";
import { useIsMobile } from "./hooks/useIsMobile";
import type { Product, ProductId, Spec } from "./types";
import { cx, themeStyle } from "./utils/theme";
import { FirstView, MobileSpecCards, SpecDetail, SpecList } from "./features/spec";
import type { Tab } from "./features/spec";
import { TokensView } from "./features/tokens";

type MobileScreen = "list" | "detail";

export function App() {
  const [activeProductId, setActiveProductId] = useState<ProductId>("lumis");
  const [specs, setSpecs] = useState<Spec[]>(initialSpecs);
  const [selectedSpecId, setSelectedSpecId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("content");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showTokens, setShowTokens] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileScreen, setMobileScreen] = useState<MobileScreen>("list");
  const isMobile = useIsMobile();
  const product = products[activeProductId];
  const selectedSpec = specs.find((spec) => spec.id === selectedSpecId) ?? null;
  const productSpecs = specs.filter((spec) => spec.productId === activeProductId);
  const tags = useMemo(
    () => [...new Set(productSpecs.flatMap((spec) => spec.tags))],
    [productSpecs],
  );
  const filteredSpecs = useMemo(() => {
    return productSpecs.filter((spec) => {
      const query = search.trim().toLowerCase();
      const matchesSearch =
        !query ||
        spec.title.toLowerCase().includes(query) ||
        spec.category.toLowerCase().includes(query);
      const matchesTag = !activeTag || spec.tags.includes(activeTag);
      return matchesSearch && matchesTag;
    });
  }, [productSpecs, search, activeTag]);

  const switchProduct = (id: ProductId) => {
    setActiveProductId(id);
    setSearch("");
    setActiveTag(null);
    setSelectedSpecId(null);
    setShowTokens(false);
    setMobileScreen("list");
  };

  const selectSpec = (id: string) => {
    setSelectedSpecId(id);
    setShowTokens(false);
    setActiveTab("content");
    if (isMobile) setMobileScreen("detail");
  };

  const updateSpec = (updated: Spec) => {
    setSpecs((current) => current.map((spec) => (spec.id === updated.id ? updated : spec)));
  };

  const searchBox = (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-app-muted" size={14} />
      <input
        className="w-full rounded-app-sm border border-app-border bg-app-bg py-2 pl-8 pr-3 text-sm text-app-text outline-none focus:border-app-accent"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="検索..."
      />
    </div>
  );

  if (isMobile) {
    return (
      <div
        className="flex h-screen flex-col bg-app-bg font-display text-app-text"
        style={themeStyle(product.tokens)}
      >
        <header className="flex shrink-0 items-center gap-3 border-b border-app-border bg-app-surface px-4 py-3">
          {mobileScreen === "detail" && (
            <button
              className="text-app-muted"
              onClick={() => setMobileScreen("list")}
              aria-label="戻る"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <div className="min-w-0 flex-1">
            <div className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-app-muted">
              SpecVault
            </div>
            <div className="truncate text-sm font-semibold text-app-accent-text">
              {mobileScreen === "detail" && selectedSpec ? selectedSpec.title : product.name}
            </div>
          </div>
          {mobileScreen === "list" ? (
            <div className="flex gap-2">
              {(Object.values(products) as Product[]).map((item) => (
                <button
                  key={item.id}
                  className={cx(
                    "grid h-8 w-8 place-items-center rounded-full border",
                    item.id === activeProductId
                      ? "border-app-accent bg-app-accent-soft"
                      : "border-app-border",
                  )}
                  onClick={() => switchProduct(item.id)}
                >
                  {item.icon}
                </button>
              ))}
            </div>
          ) : (
            <button
              className="rounded-app-sm border border-app-border p-2 text-app-muted"
              onClick={() => {
                setSelectedSpecId(null);
                setMobileScreen("list");
              }}
              aria-label="閉じる"
            >
              <X size={16} />
            </button>
          )}
        </header>
        {mobileScreen === "list" && (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-app-border bg-app-surface p-4">
              {searchBox}
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  className={cx(
                    "rounded-full border px-3 py-1 font-mono text-xs",
                    !activeTag
                      ? "border-app-accent/50 bg-app-tag text-app-tag-text"
                      : "border-app-border text-app-muted",
                  )}
                  onClick={() => setActiveTag(null)}
                >
                  すべて
                </button>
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
            </div>
            <main className="flex-1 overflow-auto p-4">
              <MobileSpecCards
                specs={filteredSpecs}
                selectedSpecId={selectedSpecId}
                onSelect={selectSpec}
              />
            </main>
          </div>
        )}
        {mobileScreen === "detail" && selectedSpec && (
          <SpecDetail
            spec={selectedSpec}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            updateSpec={updateSpec}
            onClose={() => setMobileScreen("list")}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className="flex h-screen bg-app-bg font-display text-app-text transition-colors duration-300"
      style={themeStyle(product.tokens)}
    >
      <aside
        className={cx(
          "flex shrink-0 flex-col overflow-hidden border-r border-app-border bg-app-surface transition-[width] duration-200",
          sidebarOpen ? "w-56" : "w-14",
        )}
      >
        <div className="border-b border-app-border p-2">
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <select
                className="min-w-0 flex-1 rounded-app-sm border border-app-border bg-app-bg px-2 py-1.5 font-mono text-xs font-semibold text-app-accent-text outline-none"
                value={activeProductId}
                onChange={(event) => switchProduct(event.target.value as ProductId)}
              >
                {(Object.values(products) as Product[]).map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.icon} {item.name}
                  </option>
                ))}
              </select>
              <button
                className="grid h-8 w-8 place-items-center rounded-app-sm border border-app-border text-app-muted hover:text-app-accent-text"
                onClick={() => setSidebarOpen(false)}
                aria-label="サイドバーを閉じる"
              >
                <PanelLeftClose size={16} />
              </button>
            </div>
          ) : (
            <button
              className="grid h-9 w-9 place-items-center rounded-app-sm border border-app-border text-app-muted hover:text-app-accent-text"
              onClick={() => setSidebarOpen(true)}
              aria-label="サイドバーを開く"
            >
              <PanelLeftOpen size={16} />
            </button>
          )}
        </div>
        {sidebarOpen && <div className="border-b border-app-border p-2">{searchBox}</div>}
        <div className="flex-1 overflow-auto p-2">
          {sidebarOpen ? (
            <SpecList specs={filteredSpecs} selectedSpecId={selectedSpecId} onSelect={selectSpec} />
          ) : (
            <div className="space-y-2">
              {filteredSpecs.map((spec) => (
                <button
                  key={spec.id}
                  className={cx(
                    "grid h-8 w-8 place-items-center rounded-app-sm border font-mono text-[0.62rem]",
                    selectedSpecId === spec.id
                      ? "border-app-accent bg-app-accent-soft text-app-accent-text"
                      : "border-transparent text-app-muted",
                  )}
                  onClick={() => selectSpec(spec.id)}
                  title={spec.title}
                >
                  {spec.title.slice(0, 1)}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="border-t border-app-border p-2">
          <button
            className={cx(
              "flex w-full items-center justify-center gap-2 rounded-app-sm border px-2 py-2 font-mono text-xs",
              showTokens
                ? "border-app-accent/50 bg-app-accent-soft text-app-accent-text"
                : "border-app-border text-app-muted",
            )}
            onClick={() => {
              setShowTokens(!showTokens);
              setSelectedSpecId(null);
            }}
          >
            <Palette size={15} />
            {sidebarOpen && "Tokens"}
          </button>
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {showTokens ? (
          <TokensView product={product} />
        ) : selectedSpec ? (
          <SpecDetail
            spec={selectedSpec}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            updateSpec={updateSpec}
            onClose={() => setSelectedSpecId(null)}
          />
        ) : (
          <FirstView
            product={product}
            search={search}
            setSearch={setSearch}
            tags={tags}
            activeTag={activeTag}
            setActiveTag={setActiveTag}
            filteredCount={filteredSpecs.length}
          />
        )}
      </main>
    </div>
  );
}
