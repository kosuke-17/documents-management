import type { ProductFile, SpecFile } from "./schema";
import type { Product, ProductId, Spec } from "./types";

// specs/**/product.ts を全て eager import
const productModules = import.meta.glob<{ default: ProductFile }>("../specs/*/product.ts", {
  eager: true,
});

// specs/**/*.ts のうち product.ts を除いた仕様書ファイルを全て eager import
const specModules = import.meta.glob<{ default: SpecFile }>("../specs/*/*.ts", {
  eager: true,
});

// ProductFile と Product は構造が同一なのでそのまま使用できる
export const products: Record<string, Product> = Object.fromEntries(
  Object.values(productModules).map((mod) => {
    const p = mod.default as Product;
    return [p.id, p];
  }),
);

export const specs: Spec[] = Object.entries(specModules)
  .filter(([path]) => !path.endsWith("/product.ts"))
  .map(([path, mod]) => {
    // パスから productId とファイルベースの id を生成
    // 例: ../specs/aurora/auth-flow.ts → productId="aurora", id="aurora-auth-flow"
    const segments = path.replace("../specs/", "").replace(".ts", "").split("/");
    const productId = segments[0] as ProductId;
    const fileId = segments.join("-");
    const s = mod.default;
    return {
      id: fileId,
      productId,
      title: s.title,
      category: s.category,
      tags: s.tags,
      updatedAt: s.updatedAt,
      status: s.status,
      content: s.content,
      usecases: s.usecases as Spec["usecases"],
      codeRefs: s.codeRefs,
      source: s.source,
      url: s.url,
      queryParams: s.queryParams,
    };
  })
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
