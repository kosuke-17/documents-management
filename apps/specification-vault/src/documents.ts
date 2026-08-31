import type { Usecase } from "@specificationvault/domain";

export type DocumentArtifact = {
  path: string;
  name: string;
  content: string;
};

export type FeatureDocument = {
  product: string;
  feature: string;
  documentId: string;
  specification?: DocumentArtifact;
  gherkin?: DocumentArtifact;
  testcase?: DocumentArtifact;
  usecases?: Usecase[];
  aidlc: DocumentArtifact[];
  errors: string[];
};

const markdownModules = import.meta.glob<string>("../../../packages/documents/*/*/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});
const usecaseModules = import.meta.glob<{ usecases?: Usecase[] }>(
  "../../../packages/documents/*/*/usecase.ts",
  { eager: true },
);

function parsePath(path: string) {
  const match = path.match(/packages\/documents\/([^/]+)\/([^/]+)\/([^/]+\.md)$/);
  if (!match) return null;
  const [, product, feature, file] = match;
  const sequence = feature.slice(feature.lastIndexOf("-") + 1);
  return { product, feature, file, documentId: `${product.toUpperCase()}-${sequence}` };
}

const bundles = new Map<string, FeatureDocument>();
function bundleFor(product: string, feature: string, documentId: string) {
  const key = `${product}/${feature}`;
  const existing = bundles.get(key);
  if (existing) return existing;
  const created: FeatureDocument = { product, feature, documentId, aidlc: [], errors: [] };
  bundles.set(key, created);
  return created;
}

for (const [path, content] of Object.entries(markdownModules)) {
  const parsed = parsePath(path);
  if (!parsed) continue;
  const artifact = { path, name: parsed.file, content };
  const bundle = bundleFor(parsed.product, parsed.feature, parsed.documentId);
  if (parsed.file === "specification.md") bundle.specification = artifact;
  else if (parsed.file === "gherkin.md") bundle.gherkin = artifact;
  else if (parsed.file === "testcase.md") bundle.testcase = artifact;
  else bundle.aidlc.push(artifact);
}

for (const [path, module] of Object.entries(usecaseModules)) {
  const match = path.match(/packages\/documents\/([^/]+)\/([^/]+)\/usecase\.ts$/);
  if (!match) continue;
  const [, product, feature] = match;
  const sequence = feature.slice(feature.lastIndexOf("-") + 1);
  bundleFor(product, feature, `${product.toUpperCase()}-${sequence}`).usecases =
    module.usecases ?? [];
}

for (const bundle of bundles.values()) {
  if (!bundle.specification) bundle.errors.push("specification.md がありません");
  if (!bundle.gherkin) bundle.errors.push("gherkin.md がありません");
  if (!bundle.testcase) bundle.errors.push("testcase.md がありません");
  if (!bundle.usecases) bundle.errors.push("usecase.ts がありません");
}

export const featureDocuments = [...bundles.values()];
export const documentsById = Object.fromEntries(
  featureDocuments.map((document) => [document.documentId, document]),
);
