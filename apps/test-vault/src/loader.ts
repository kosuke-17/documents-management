import { assertUniqueDocumentIds } from "@specvault/domain";
import type { ProjectFile, TestCaseFile } from "./schema";
import type { Project, TestCase } from "./types";

// testcases/*/project.ts を全て eager import
const projectModules = import.meta.glob<{ default: ProjectFile }>("../testcases/*/project.ts", {
  eager: true,
});

// testcases/*/*.ts のうち project.ts を除いたテストケースファイルを全て eager import
const testcaseModules = import.meta.glob<{ default: TestCaseFile }>("../testcases/*/*.ts", {
  eager: true,
});

export const projects: Project[] = Object.values(projectModules).map((mod) => mod.default);

export const testcases: TestCase[] = Object.entries(testcaseModules)
  .filter(([path]) => !path.endsWith("/project.ts"))
  .map(([path, mod]) => {
    // パスから projectId とファイルベースの id を生成
    // 例: ../testcases/aurora/login.ts → projectId="aurora", id="aurora-login"
    const segments = path.replace("../testcases/", "").replace(".ts", "").split("/");
    const projectId = segments[0];
    const fileId = segments.join("-");
    const tc = mod.default;
    return {
      id: fileId,
      // documentId はファイルが明示的に持つ正準キー。documentType は
      // testcases/ 配下にあることで決まるためここで補う。
      documentId: tc.documentId,
      documentType: "TESTCASE" as const,
      projectId,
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

// documentId の欠落・重複・形式不正はロード時に落とす。暗黙の id 規約に頼って
// 壊れても気づけなかった過去（specId: "okamu-chat-001"）の再発防止。
assertUniqueDocumentIds(testcases);
