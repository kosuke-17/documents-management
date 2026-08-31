import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

const root = join(new URL(".", import.meta.url).pathname, "..");
const documentsRoot = join(root, "packages/documents");
const required = ["specification.md", "gherkin.md", "testcase.md", "usecase.ts"];
const errors = [];
let count = 0;

for (const product of readdirSync(documentsRoot, { withFileTypes: true })) {
  if (!product.isDirectory() || product.name.startsWith("_")) continue;
  for (const feature of readdirSync(join(documentsRoot, product.name), { withFileTypes: true })) {
    if (!feature.isDirectory() || !feature.name.startsWith(`${product.name}-`)) continue;
    count += 1;
    const dir = join(documentsRoot, product.name, feature.name);
    for (const name of required)
      if (!existsSync(join(dir, name))) errors.push(`${relative(root, dir)}: ${name} がありません`);
    for (const area of ["inception", "construction"]) {
      const areaDir = join(dir, area);
      if (!existsSync(areaDir)) continue;
      for (const name of readdirSync(areaDir).filter((entry) => entry.endsWith(".md"))) {
        const path = join(areaDir, name);
        if (!readFileSync(path, "utf8").includes("```mermaid"))
          errors.push(`${relative(root, path)}: Mermaid図がありません`);
      }
    }
    const id = feature.name.slice(feature.name.lastIndexOf("-") + 1);
    if (!/^\d+$/.test(id)) errors.push(`${relative(root, dir)}: 機能番号が不正です`);
  }
}
if (errors.length)
  throw new Error(`機能ドキュメント検証失敗:\n${errors.map((e) => `- ${e}`).join("\n")}`);
console.log(`機能ドキュメント検証成功: ${count}件`);
