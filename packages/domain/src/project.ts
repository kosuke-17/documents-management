/**
 * Project — ドキュメントをまとめる最上位のグルーピング。
 *
 * Backlog の projects に相当し、配下の Document（Specification / TestCase）は
 * `<PROJECT_KEY>-<連番>` 形式の documentId を持つ。
 */

/** ディレクトリ名と一致する小文字ケバブの識別子。例 "tamusite" / "okamu-agent" */
export type ProjectId = string;

/** documentId の先頭に載る大文字キー。例 "TAMUSITE" / "OKAMU-AGENT" */
export type ProjectKey = string;

export type Project = {
  id: ProjectId;
  name: string;
  description?: string;
  icon?: string;
  /**
   * documentId に使う大文字キーの明示指定。省略時は id を大文字化して導出する。
   * 長い id（例 "okamu-agent"）を短縮したい場合にのみ指定する。
   */
  key?: ProjectKey;
  /** ドリフト検知・コード参照解決の基準となるソースリポジトリの場所。 */
  repo?: {
    path: string;
    defaultBranch: string;
  };
};

/** Project から documentId 用の大文字キーを求める。`key` の明示指定が優先される。 */
export function projectKeyOf(project: Pick<Project, "id" | "key">): ProjectKey {
  return project.key ?? project.id.toUpperCase();
}
