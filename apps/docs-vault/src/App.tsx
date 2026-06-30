import { useEffect, useMemo, useState } from "react";
import { useMatch, useNavigate } from "react-router-dom";
import { OnboardingProvider } from "@specvault/onboarding";
import { products, specs as initialSpecs } from "./loader";
import { useIsMobile } from "./hooks/useIsMobile";
import { usePersistedState } from "./hooks/usePersistedState";
import { DOCS_TOUR_KEY, docsTourSteps } from "./onboarding";
import type { ProductId, Spec } from "./types";
import { c, panelStyle, shellStyle } from "./ui/glass";
import { FirstView, SpecDetail, SpecList } from "./features/spec";
import type { Tab } from "./features/spec";

const productList = Object.values(products);

export function App() {
  const navigate = useNavigate();
  // URL からの id 起点ルーティング。プロダクト名を動的セグメントに持つ
  // /spec/:productId/:fileId と /spec/:productId/:fileId/flow を扱う。
  // Spec の内部 id は `${productId}-${fileId}`（loader.ts 参照）なので相互変換する。
  const match = useMatch("/spec/:productId/:fileId/*");
  const routeProductId = match?.params.productId ?? null;
  const routeFileId = match?.params.fileId ?? null;
  const routeSpecId = routeProductId && routeFileId ? `${routeProductId}-${routeFileId}` : null;
  const activeTab: Tab = match?.params["*"] === "flow" ? "flow" : "content";

  // 既定は読み込まれた最初のプロダクト。特定 id を直書きすると、その
  // プロダクトが未同梱の環境（公開リポジトリのデモ等）で参照エラーになる。
  // 選択中プロダクトはユーザー設定として localStorage に保存する。
  const fallbackProductId = productList[0]?.id ?? "aurora";
  const [storedProductId, setActiveProductId] = usePersistedState<ProductId>(
    "docs-vault:activeProductId",
    fallbackProductId,
  );
  // 保存済み id が現環境に存在しない場合はフォールバックする。
  const activeProductId = products[storedProductId] ? storedProductId : fallbackProductId;

  const [specs, setSpecs] = useState<Spec[]>(initialSpecs);
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const isMobile = useIsMobile();

  const product = products[activeProductId];
  const selectedSpec = specs.find((spec) => spec.id === routeSpecId) ?? null;

  // 不正な id への直リンクはトップへ戻す。
  useEffect(() => {
    if (routeSpecId && !selectedSpec) navigate("/", { replace: true });
  }, [routeSpecId, selectedSpec, navigate]);

  // 別プロダクトの Spec に直リンクされたら、そのプロダクトへ自動で切り替える。
  useEffect(() => {
    if (selectedSpec && selectedSpec.productId !== activeProductId) {
      setActiveProductId(selectedSpec.productId);
    }
  }, [selectedSpec, activeProductId, setActiveProductId]);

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
    navigate("/");
  };

  // Spec の内部 id（`${productId}-${fileId}`）から URL パスを生成する。
  // productId 自体にハイフンを含んでも壊れないよう、長さで前置詞を除去する。
  const specPath = (spec: Spec) =>
    `/spec/${spec.productId}/${spec.id.slice(spec.productId.length + 1)}`;

  const selectSpec = (id: string) => {
    const spec = specs.find((s) => s.id === id);
    if (spec) navigate(specPath(spec));
  };

  const setActiveTab = (tab: Tab) => {
    if (!routeProductId || !routeFileId) return;
    const base = `/spec/${routeProductId}/${routeFileId}`;
    navigate(tab === "flow" ? `${base}/flow` : base);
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
      selectedSpecId={routeSpecId}
      onSelect={selectSpec}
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
    selectedSpec ? (
      <SpecDetail
        spec={selectedSpec}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        updateSpec={updateSpec}
        onBack={onBack}
        isMobile={isMobile}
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

  const shell = isMobile ? (
    <div style={shellStyle(true)}>
      {selectedSpec ? <div style={panelStyle}>{detailContent(() => navigate("/"))}</div> : list}
    </div>
  ) : (
    <div style={shellStyle(false)}>
      {list}
      <div style={panelStyle}>{detailContent()}</div>
    </div>
  );

  return (
    <OnboardingProvider steps={docsTourSteps} storageKey={DOCS_TOUR_KEY}>
      {shell}
    </OnboardingProvider>
  );
}
