---
name: extract-testcases
description: >
  specification-vault の既存 Specification（仕様書）から Gherkin 受け入れ条件を取り出し、
  testcase-vault の testcases/ ディレクトリにテストケースとして追加するスキル。
  ユーザーが「テストケースを抽出したい」「テストケースを作りたい」「仕様からテストを起こしたい」
  「/extract-testcases」と言ったときに使う。
  抽出元は apps/specification-vault/specifications/ にある既存 Specification の `## 受け入れ条件（Gherkin形式）` セクション。
  対象スコープは Specification 1 件 = テストケース 1 件（Feature 単位）。コードベースは読まない。
---

# extract-testcases

specification-vault の既存 Specification に書かれた Gherkin を、testcase-vault の TestCaseFile 形式に変換して
`apps/testcase-vault/testcases/<projectId>/<spec-filename>.ts` に追加する。

## このスキルの位置づけ

- **抽出元**: `apps/specification-vault/specifications/<projectId>/<filename>.ts` の `content` 内にある
  ` ```gherkin ` ブロック（`## 受け入れ条件（Gherkin形式）` セクション）。
- **抽出先**: `apps/testcase-vault/testcases/<projectId>/<filename>.ts`。
- コードベースは読まない。`/discover-screens` も不要。Specification がすでに Gherkin を持っているため、
  それを TestCaseFile に再パッケージするだけ。
- Specification 側で Gherkin を整備する → このスキルでテストへ落とす、という Specification→Test パイプラインの後半を担う。

> コードベースから直接テストを起こしたい（Specification がまだ無い）場合は、先に specification-vault で
> `/discover-screens` → `/extract-specification` を行ってから本スキルを使う。

## 呼び出し方

```
/extract-testcases --project <projectId> [--specs "<filename1,filename2,...>"] [--dry-run]
```

オプション:

- `--project`: 対象 projectId スラグ（`apps/specification-vault/specifications/<projectId>/` のディレクトリ名）。
- `--specs`: 変換対象の Specification をファイル名（拡張子なし）のカンマ区切りで指定。
  省略時はそのプロジェクトの全 Specification（`project.ts` を除く）を対象にする。
- `--dry-run`: ファイルに書き込まずプレビューだけ表示する。

例:

```
/extract-testcases --project tamusite --specs "blog-search,blog-detail"
/extract-testcases --project aurora            # aurora の全 Specification を変換
```

## 手順

### Step 1 — 引数を解析する

ユーザーメッセージから抽出する:

- `projectId`（`--project` の後）
- `specFilenames`（`--specs` の後、カンマで分割。省略可）
- `dryRun`（`--dry-run` が含まれれば true）

`--project` が無い場合は、`apps/specification-vault/specifications/` のディレクトリ一覧を提示して、どのプロジェクトか尋ねる。

### Step 2 — 対象 Specification を確定する

`apps/specification-vault/specifications/<projectId>/` が存在するか確認する。無ければ
「specification-vault に projectId=<projectId> の Specification がありません」と伝えて中断する。

- `--specs` 指定あり: 各ファイル名が `apps/specification-vault/specifications/<projectId>/<name>.ts` に存在するか確認。
  存在しないものは報告し、存在するものだけで続行する。
- `--specs` 指定なし: `apps/specification-vault/specifications/<projectId>/*.ts` から `project.ts` を除いた全ファイルを対象にする。

### Step 3 — 各 Specification から Gherkin を取り出す

対象 Specification ファイルを読み、`content` 配列の中から ` ```gherkin ` と ` ``` ` で
囲まれたブロックを取り出す。フェンス行（` ```gherkin ` と閉じ ` ``` `）は含めない。
中身（`Feature:` から始まる本文）だけを取り出す。

Gherkin ブロックが見つからない Specification はスキップし、その旨を報告する。

各 Specification について、生成する TestCaseFile の値を決める:

| フィールド        | 値の決め方                                                                   |
| ----------------- | ---------------------------------------------------------------------------- |
| `documentId`      | 下記「documentId の採番」で取得した値（**必須**）                            |
| `title`           | Specification の `title` をそのまま使う                                      |
| `specificationId` | **抽出元 Specification の `documentId` をそのまま転記**（例 `TAMUSITE-7`）   |
| `tags`            | Specification の `tags` をそのまま流用する                                   |
| `gherkin`         | Step 3 で取り出した Gherkin 本文                                             |
| `url`             | Specification に `url` があればそのまま流用する（無ければ省略）              |
| `queryParams`     | Specification に `queryParams` があればそのまま流用する（無ければ省略）      |
| `createdAt`       | 今日の日付（`YYYY-MM-DD HH:mm:ss` 形式。`date '+%Y-%m-%d %H:%M:%S'` で取得） |
| `updatedAt`       | 同上                                                                         |
| `runs`            | **含めない**（実行履歴は空。UI 上でテスト実行すると追加される）              |

> `url` / `queryParams` は Specification が持つ構造化フィールドをそのまま転記する。
> Specification 側に無い場合に Gherkin 本文から推測して新たに作り出さない（捏造禁止）。

#### documentId の採番

```bash
node scripts/assign-document-ids.mjs --next <projectId>
```

次に空いている documentId が返る。複数件作る場合はそこから連番で割り当てる。
採番スコープは project 単位で、SPECIFICATION と TESTCASE は**同一番号空間を共有する**
（`TAMUSITE-7` の仕様に対しテストは `TAMUSITE-21` のように**番号は一致しない**）。

`documentId` の欠落・重複・形式不正は `assertUniqueDocumentIds` がロード時に throw し、
アプリが起動しなくなる。**必ず付与すること。**

#### 仕様との紐付け

`specificationId` は**抽出元 Specification の `documentId`**（`TAMUSITE-7` 等）を指す。
ファイル名の一致に依存した旧方式（`<projectId>-<filename>`）は廃止済み。

specification-vault からは `/testcase/by-specification/<specificationId>` で逆引きされるため、
この値が正しくないと「テストを見る」リンクが not-found になる。

### Step 4 — project.ts の有無を確認する

`apps/testcase-vault/testcases/<projectId>/project.ts` が存在するか確認する。

- 存在する → そのまま。
- 存在しない → `apps/specification-vault/specifications/<projectId>/project.ts` を読み、`id` / `name` /
  `description` / `icon` の 4 フィールドだけを抜き出して testcase-vault 用の ProjectFile を作る
  （**`tokens` は testcase-vault の ProjectFile には不要なので含めない**）。

> testcase-vault には specification-vault のような `ProjectId` Union 型は無いため、`types.ts` の編集は不要。

### Step 5 — プレビューを表示して確認を取る

以下を表示する:

- 生成するテストケースの件数
- 各テストケースの `title` / `specificationId` / 出力先パス / 含まれる Scenario 数
- 新規 `project.ts` を作るかどうか

`--dry-run` の場合はここで終了する。そうでなければ「ファイルに書き込みますか？ (y/n)」と尋ねる。

### Step 6 — testcases/ に書き込む

ユーザーが確認したら:

**① project.ts を作成する（新規プロジェクトのみ）:**

`apps/testcase-vault/testcases/<projectId>/project.ts` を作成する。

```typescript
import type { ProjectFile } from "../../src/schema";

const project: ProjectFile = {
  id: "<projectId>",
  name: "<name>",
  description: "<description>",
  icon: "<icon>",
};

export default project;
```

**② 各テストケースファイルを作成する:**

`apps/testcase-vault/testcases/<projectId>/<spec-filename>.ts` を 1 ファイルずつ作成する。
`gherkin` は通常のテンプレートリテラルで書く（Gherkin 本文にバックティックは含まれないため安全）。

```typescript
import type { TestCaseFile } from "../../src/schema";

const gherkin = `Feature: ブログ検索

  Scenario: 全記事が日付の新しい順に表示される
    Given ユーザーがブログ検索ページを開く
    Then 全記事が日付の新しい順に一覧表示される`;

const testcase: TestCaseFile = {
  documentId: "TAMUSITE-21", // assign-document-ids.mjs --next で採番した値
  title: "ブログ検索",
  specificationId: "TAMUSITE-7", // 抽出元 Specification の documentId
  tags: ["ブログ", "検索", "ページネーション"],
  gherkin,
  // url / queryParams は Specification にある場合のみ転記する（無ければ両方とも省略）
  url: "/blog",
  queryParams: [{ key: "q", value: "react", description: "検索キーワード" }],
  createdAt: "2026-06-29 10:00:00",
  updatedAt: "2026-06-29 10:00:00",
};

export default testcase;
```

**③ 型チェックを実行する:**

```bash
pnpm --filter testcase-vault typecheck
```

> （`vp check` でリント＋フォーマットまで一括で見てもよい。）
> 型エラーがあれば内容をユーザーに報告する。エラーが無ければ、生成件数と出力先を伝えて完了する。

## 注意・禁止事項

- **Gherkin を勝手に書き換えない**。Specification に書かれた受け入れ条件をそのまま転記するのが原則。
  誤字レベルの明確な修正を超える編集（Scenario の追加・削除・文意変更）はしない。
- **出力ファイル名は Specification のファイル名と一致させる**（対応関係を人が追いやすくするため。
  紐付けそのものは `specificationId` が担うので、ファイル名は整合の条件ではない）。
- **`runs` を捏造しない**。抽出時点では実行履歴は空。
- **`tokens` を project.ts に入れない**（testcase-vault の ProjectFile には存在しないフィールド）。
- バックティックを含む文字列が万一必要になった場合のみ、配列 `.join("\n")` 形式に切り替える。
