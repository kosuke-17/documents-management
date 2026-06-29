import { useMemo, useState } from "react";
import { products, specs as initialSpecs } from "./loader";
import { useIsMobile } from "./hooks/useIsMobile";
import type { ProductId, Spec } from "./types";
import { c, panelStyle, shellStyle } from "./ui/glass";
import { FirstView, SpecDetail, SpecList } from "./features/spec";
import type { Tab } from "./features/spec";
import { TokensView } from "./features/tokens";

type MobileScreen = "list" | "detail";

const productList = Object.values(products);

export function App() {
  // 既定は読み込まれた最初のプロダクト。特定 id を直書きすると、その
  // プロダクトが未同梱の環境（公開リポジトリのデモ等）で参照エラーになる。
  const [activeProductId, setActiveProductId] = useState<ProductId>(productList[0]?.id ?? "aurora");
  const [specs, setSpecs] = useState<Spec[]>(initialSpecs);
  const [selectedSpecId, setSelectedSpecId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("content");
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [showTokens, setShowTokens] = useState(false);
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
      const query = search.trim().replace(/^#/, "").toLowerCase();
      const matchesSearch =
        !query ||
        spec.title.toLowerCase().includes(query) ||
        spec.category.toLowerCase().includes(query) ||
        spec.tags.some((tag) => tag.toLowerCase().includes(query));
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

  const toggleTokens = () => {
    const next = !showTokens;
    setShowTokens(next);
    if (next) setSelectedSpecId(null);
    if (isMobile) setMobileScreen(next ? "detail" : "list");
  };

  const updateSpec = (updated: Spec) => {
    setSpecs((current) => current.map((spec) => (spec.id === updated.id ? updated : spec)));
  };

  const list = (
    <SpecList
      products={productList}
      activeProductId={activeProductId}
      onProduct={switchProduct}
      search={search}
      onSearch={setSearch}
      specs={filteredSpecs}
      selectedSpecId={selectedSpecId}
      onSelect={selectSpec}
      showTokens={showTokens}
      onToggleTokens={toggleTokens}
      isMobile={isMobile}
    />
  );

  const emptyState = (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
      }}
    >
      <div style={{ fontSize: 15, color: c.ink, fontWeight: 600 }}>{product?.name}</div>
      <div style={{ fontSize: 13, color: c.dim }}>仕様書を選択してください</div>
    </div>
  );

  const detailContent = (onBack?: () => void) =>
    showTokens ? (
      <TokensView />
    ) : selectedSpec ? (
      <SpecDetail
        spec={selectedSpec}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateSpec={updateSpec}
        onBack={onBack}
      />
    ) : isMobile || !product ? (
      emptyState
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
    );

  if (isMobile) {
    return (
      <div style={shellStyle(true)}>
        {mobileScreen === "list" ? (
          list
        ) : (
          <div style={panelStyle}>{detailContent(() => setMobileScreen("list"))}</div>
        )}
      </div>
    );
  }

  return (
    <div style={shellStyle(false)}>
      {list}
      <div style={panelStyle}>{detailContent()}</div>
    </div>
  );
}
