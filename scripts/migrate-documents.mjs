import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const root = join(new URL(".", import.meta.url).pathname, "..");
const sourceRoot = join(root, "apps/specification-vault");
const outputRoot = join(root, "packages/documents");

const files = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? files(path) : entry.name.endsWith(".ts") ? [path] : [];
  });

const specs = files(join(sourceRoot, "specifications")).filter(
  (path) => basename(path) !== "project.ts",
);
const testcases = files(join(sourceRoot, "testcases")).filter(
  (path) => basename(path) !== "project.ts",
);
const testsBySpecification = new Map();

for (const path of testcases) {
  const testcase = (await import(pathToFileURL(path))).default;
  if (testcase.specificationId) testsBySpecification.set(testcase.specificationId, testcase);
}

const extractGherkin = (content) =>
  content.match(/```gherkin\n([\s\S]*?)\n```/)?.[1] ??
  "Feature: 受け入れ条件\n\n  Scenario: 未定義\n    Given 仕様に対応する条件が定義されている";
const withoutGherkin = (content) =>
  content.replace(/\n*```gherkin\n[\s\S]*?\n```\n*/g, "\n").trim();
const write = (path, content) => {
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, content.endsWith("\n") ? content : `${content}\n`, "utf8");
};

for (const path of specs) {
  const spec = (await import(pathToFileURL(path))).default;
  const product = relative(join(sourceRoot, "specifications"), path).split("/")[0];
  const sequence = spec.documentId.slice(spec.documentId.lastIndexOf("-") + 1);
  const featureDir = join(outputRoot, product, `${product}-${sequence}`);
  const gherkin = extractGherkin(spec.content);
  const testcase = testsBySpecification.get(spec.documentId);
  const specification = [
    `# ${spec.title}`,
    withoutGherkin(spec.content),
    `\n\nDocument ID: \`${spec.documentId}\`  \n更新日: ${spec.updatedAt}`,
  ].join("\n");
  write(join(featureDir, "specification.md"), specification);
  write(join(featureDir, "gherkin.md"), `# 受け入れ条件\n\n\`\`\`gherkin\n${gherkin}\n\`\`\``);
  const testcaseBody = testcase
    ? `# テストケース\n- Document ID: \`${testcase.documentId}\`\n- 対応仕様: \`${spec.documentId}\`\n- タグ: ${testcase.tags.map((tag) => `\`${tag}\``).join(", ")}\n\n\`\`\`gherkin\n${testcase.gherkin}\n\`\`\``
    : `# テストケース\n\n対応するテストケースは未作成です。`;
  write(join(featureDir, "testcase.md"), testcaseBody);
  write(
    join(featureDir, "usecase.ts"),
    `export const usecases = ${JSON.stringify(spec.usecases, null, 2)};`,
  );
}

console.log(`移行完了: 仕様 ${specs.length}件 / テスト ${testcases.length}件`);
