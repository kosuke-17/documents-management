import { assertUniqueDocumentIds } from "@specvault/domain";
import type { ProjectFile, SpecFile } from "./schema";
import type { Project, ProjectId, Spec } from "./types";

// specs/**/project.ts を全て eager import
const projectModules = import.meta.glob<{ default: ProjectFile }>("../specs/*/project.ts", {
  eager: true,
});

// specs/**/*.ts のうち project.ts を除いた仕様書ファイルを全て eager import
const specModules = import.meta.glob<{ default: SpecFile }>("../specs/*/*.ts", {
  eager: true,
});

// ProjectFile と Project は構造が同一なのでそのまま使用できる
export const projects: Record<string, Project> = Object.fromEntries(
  Object.values(projectModules).map((mod) => {
    const p = mod.default as Project;
    return [p.id, p];
  }),
);

export const specs: Spec[] = Object.entries(specModules)
  .filter(([path]) => !path.endsWith("/project.ts"))
  .map(([path, mod]) => {
    // パスから projectId とファイルベースの id を生成
    // 例: ../specs/aurora/auth-flow.ts → projectId="aurora", id="aurora-auth-flow"
    const segments = path.replace("../specs/", "").replace(".ts", "").split("/");
    const projectId = segments[0] as ProjectId;
    const fileId = segments.join("-");
    const s = mod.default;
    return {
      id: fileId,
      // documentId はファイルが明示的に持つ正準キー。documentType は
      // specs/ 配下にあることで決まるためここで補う。
      documentId: s.documentId,
      documentType: "SPECIFICATION" as const,
      projectId,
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

// documentId の欠落・重複・形式不正はロード時に落とす。暗黙の id 規約に頼って
// 壊れても気づけなかった過去（specId: "okamu-chat-001"）の再発防止。
assertUniqueDocumentIds(specs);
