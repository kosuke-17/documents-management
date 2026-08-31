import { assertUniqueDocumentIds } from "@specificationvault/domain";
import type { ProjectFile, TestCaseFile } from "./schema";
import type { Project, TestCase } from "./types";

// 仕様書とテストケースで同じプロジェクト定義を共有する。
const projectModules = import.meta.glob<{ default: ProjectFile }>(
  "../specifications/*/project.ts",
  {
    eager: true,
  },
);

// testcases/*/*.ts のうち project.ts を除いたテストケースファイルを全て eager import
const testcaseModules = import.meta.glob<{ default: TestCaseFile }>("../testcases/*/*.ts", {
  eager: true,
});

export const projects: Project[] = Object.values(projectModules).map((mod) => mod.default);

export const testcases: TestCase[] = Object.entries(testcaseModules)
  .filter(([path]) => !path.endsWith("/project.ts"))
  .map(([path, mod]) => {
    // projectId はディレクトリ名。例: ../testcases/aurora/login.ts → "aurora"
    const projectId = path.replace("../testcases/", "").split("/")[0];
    const tc = mod.default;
    return {
      // documentId はファイルが明示的に持つ正準キー。documentType は
      // testcases/ 配下にあることで決まるためここで補う。
      documentId: tc.documentId,
      documentType: "TESTCASE" as const,
      projectId,
      specificationId: tc.specificationId,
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
