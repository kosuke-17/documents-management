import { assertUniqueDocumentIds } from "@specificationvault/domain";
import type { ProjectFile, SpecificationFile } from "./schema";
import type { Project, ProjectId, Specification } from "./types";
export { documentsById, featureDocuments } from "./documents";

// specifications/**/project.ts を全て eager import
const projectModules = import.meta.glob<{ default: ProjectFile }>(
  "../specifications/*/project.ts",
  {
    eager: true,
  },
);

// specifications/**/*.ts のうち project.ts を除いた仕様書ファイルを全て eager import
const specificationModules = import.meta.glob<{ default: SpecificationFile }>(
  "../specifications/*/*.ts",
  {
    eager: true,
  },
);

// ProjectFile と Project は構造が同一なのでそのまま使用できる
export const projects: Record<string, Project> = Object.fromEntries(
  Object.values(projectModules).map((mod) => {
    const p = mod.default as Project;
    return [p.id, p];
  }),
);

export const specifications: Specification[] = Object.entries(specificationModules)
  .filter(([path]) => !path.endsWith("/project.ts"))
  .map(([path, mod]) => {
    // projectId はディレクトリ名。例: ../specifications/aurora/auth-flow.ts → "aurora"
    const projectId = path.replace("../specifications/", "").split("/")[0] as ProjectId;
    const s = mod.default;
    return {
      // documentId はファイルが明示的に持つ正準キー。documentType は
      // specifications/ 配下にあることで決まるためここで補う。
      documentId: s.documentId,
      documentType: "SPECIFICATION" as const,
      projectId,
      title: s.title,
      category: s.category,
      tags: s.tags,
      updatedAt: s.updatedAt,
      status: s.status,
      content: s.content,
      usecases: s.usecases as Specification["usecases"],
      codeRefs: s.codeRefs,
      source: s.source,
      url: s.url,
      queryParams: s.queryParams,
    };
  })
  .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

// documentId の欠落・重複・形式不正はロード時に落とす。暗黙の id 規約に頼って
// 壊れても気づけなかった過去（specId: "okamu-chat-001"）の再発防止。
assertUniqueDocumentIds(specifications);
