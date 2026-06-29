import type { ProductFile, TestCaseFile } from "./schema";
import type { Product, TestCase } from "./types";

// testcases/*/product.ts を全て eager import
const productModules = import.meta.glob<{ default: ProductFile }>("../testcases/*/product.ts", {
  eager: true,
});

// testcases/*/*.ts のうち product.ts を除いたテストケースファイルを全て eager import
const testcaseModules = import.meta.glob<{ default: TestCaseFile }>("../testcases/*/*.ts", {
  eager: true,
});

export const products: Product[] = Object.values(productModules).map((mod) => mod.default);

export const testcases: TestCase[] = Object.entries(testcaseModules)
  .filter(([path]) => !path.endsWith("/product.ts"))
  .map(([path, mod]) => {
    // パスから productId とファイルベースの id を生成
    // 例: ../testcases/aurora/login.ts → productId="aurora", id="aurora-login"
    const segments = path.replace("../testcases/", "").replace(".ts", "").split("/");
    const productId = segments[0];
    const fileId = segments.join("-");
    const tc = mod.default;
    return {
      id: fileId,
      productId,
      specId: tc.specId,
      title: tc.title,
      tags: tc.tags,
      gherkin: tc.gherkin,
      createdAt: tc.createdAt,
      updatedAt: tc.updatedAt,
      runs: (tc.runs ?? []) as TestCase["runs"],
      url: tc.url,
      queryParams: tc.queryParams,
    };
  });
