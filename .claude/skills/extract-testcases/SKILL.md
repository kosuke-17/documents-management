---
name: extract-testcases
description: >
  docs-vault の既存 Spec（仕様書）から Gherkin 受け入れ条件を取り出し、
  test-vault の testcases/ ディレクトリにテストケースとして追加するスキル。
  ユーザーが「テストケースを抽出したい」「テストケースを作りたい」「仕様からテストを起こしたい」
  「/extract-testcases」と言ったときに使う。
  抽出元は apps/docs-vault/specs/ にある既存 Spec の `## 受け入れ条件（Gherkin形式）` セクション。
  対象スコープは Spec 1 件 = テストケース 1 件（Feature 単位）。コードベースは読まない。
---

# extract-testcases

docs-vault の既存 Spec に書かれた Gherkin を、test-vault の TestCaseFile 形式に変換して
`apps/test-vault/testcases/<productId>/<spec-filename>.ts` に追加する。

## このスキルの位置づけ

- **抽出元**: `apps/docs-vault/specs/<productId>/<filename>.ts` の `content` 内にある
  ` ```gherkin ` ブロック（`## 受け入れ条件（Gherkin形式）` セクション）。
- **抽出先**: `apps/test-vault/testcases/<productId>/<filename>.ts`。
- コードベースは読まない。`/discover-screens` も不要。Spec がすでに Gherkin を持っているため、
  それを TestCaseFile に再パッケージするだけ。
- Spec 側で Gherkin を整備する → このスキルでテストへ落とす、という Spec→Test パイプラインの後半を担う。

> コードベースから直接テストを起こしたい（Spec がまだ無い）場合は、先に docs-vault で
> `/discover-screens` → `/extract-spec` を行ってから本スキルを使う。

## 呼び出し方

```
/extract-testcases --product <productId> [--specs "<filename1,filename2,...>"] [--dry-run]
```

オプション:

- `--product`: 対象 productId スラグ（`apps/docs-vault/specs/<productId>/` のディレクトリ名）。
- `--specs`: 変換対象の Spec をファイル名（拡張子なし）のカンマ区切りで指定。
  省略時はそのプロダクトの全 Spec（`product.ts` を除く）を対象にする。
- `--dry-run`: ファイルに書き込まずプレビューだけ表示する。

例:

```
/extract-testcases --product tamusite --specs "blog-search,blog-detail"
/extract-testcases --product aurora            # aurora の全 Spec を変換
```

## 手順

### Step 1 — 引数を解析する

ユーザーメッセージから抽出する:

- `productId`（`--product` の後）
- `specFilenames`（`--specs` の後、カンマで分割。省略可）
- `dryRun`（`--dry-run` が含まれれば true）

`--product` が無い場合は、`apps/docs-vault/specs/` のディレクトリ一覧を提示して、どのプロダクトか尋ねる。

### Step 2 — 対象 Spec を確定する

`apps/docs-vault/specs/<productId>/` が存在するか確認する。無ければ
「docs-vault に productId=<productId> の Spec がありません」と伝えて中断する。

- `--specs` 指定あり: 各ファイル名が `apps/docs-vault/specs/<productId>/<name>.ts` に存在するか確認。
  存在しないものは報告し、存在するものだけで続行する。
- `--specs` 指定なし: `apps/docs-vault/specs/<productId>/*.ts` から `product.ts` を除いた全ファイルを対象にする。

### Step 3 — 各 Spec から Gherkin を取り出す

対象 Spec ファイルを読み、`content` 配列の中から ` ```gherkin ` と ` ``` ` で
囲まれたブロックを取り出す。フェンス行（` ```gherkin ` と閉じ ` ``` `）は含めない。
中身（`Feature:` から始まる本文）だけを取り出す。

Gherkin ブロックが見つからない Spec はスキップし、その旨を報告する。

各 Spec について、生成する TestCaseFile の値を決める:

| フィールド    | 値の決め方                                                                   |
| ------------- | ---------------------------------------------------------------------------- |
| `title`       | Spec の `title` をそのまま使う                                               |
| `specId`      | `"<productId>-<spec-filename>"`（docs-vault の Spec id 規則と一致させる）    |
| `tags`        | Spec の `tags` をそのまま流用する                                            |
| `gherkin`     | Step 3 で取り出した Gherkin 本文                                             |
| `url`         | Spec に `url` があればそのまま流用する（無ければ省略）                       |
| `queryParams` | Spec に `queryParams` があればそのまま流用する（無ければ省略）               |
| `createdAt`   | 今日の日付（`YYYY-MM-DD HH:mm:ss` 形式。`date '+%Y-%m-%d %H:%M:%S'` で取得） |
| `updatedAt`   | 同上                                                                         |
| `runs`        | **含めない**（実行履歴は空。UI 上でテスト実行すると追加される）              |

> `url` / `queryParams` は Spec が持つ構造化フィールドをそのまま転記する。
> Spec 側に無い場合に Gherkin 本文から推測して新たに作り出さない（捏造禁止）。

> **id の対応**: test-vault の loader はファイルパスから id を生成する
> (`testcases/<productId>/<filename>.ts` → `<productId>-<filename>`)。
> 出力ファイル名を Spec のファイル名と同じにすれば、テストケース id と `specId` が一致し、
> Spec とテストが自然に紐付く。**出力ファイル名は必ず Spec のファイル名に合わせること。**

### Step 4 — product.ts の有無を確認する

`apps/test-vault/testcases/<productId>/product.ts` が存在するか確認する。

- 存在する → そのまま。
- 存在しない → `apps/docs-vault/specs/<productId>/product.ts` を読み、`id` / `name` /
  `description` / `icon` の 4 フィールドだけを抜き出して test-vault 用の ProductFile を作る
  （**`tokens` は test-vault の ProductFile には不要なので含めない**）。

> test-vault には docs-vault のような `ProductId` Union 型は無いため、`types.ts` の編集は不要。

### Step 5 — プレビューを表示して確認を取る

以下を表示する:

- 生成するテストケースの件数
- 各テストケースの `title` / `specId` / 出力先パス / 含まれる Scenario 数
- 新規 `product.ts` を作るかどうか

`--dry-run` の場合はここで終了する。そうでなければ「ファイルに書き込みますか？ (y/n)」と尋ねる。

### Step 6 — testcases/ に書き込む

ユーザーが確認したら:

**① product.ts を作成する（新規プロダクトのみ）:**

`apps/test-vault/testcases/<productId>/product.ts` を作成する。

```typescript
import type { ProductFile } from "../../src/schema";

const product: ProductFile = {
  id: "<productId>",
  name: "<name>",
  description: "<description>",
  icon: "<icon>",
};

export default product;
```

**② 各テストケースファイルを作成する:**

`apps/test-vault/testcases/<productId>/<spec-filename>.ts` を 1 ファイルずつ作成する。
`gherkin` は通常のテンプレートリテラルで書く（Gherkin 本文にバックティックは含まれないため安全）。

```typescript
import type { TestCaseFile } from "../../src/schema";

const gherkin = `Feature: ブログ検索

  Scenario: 全記事が日付の新しい順に表示される
    Given ユーザーがブログ検索ページを開く
    Then 全記事が日付の新しい順に一覧表示される`;

const testcase: TestCaseFile = {
  title: "ブログ検索",
  specId: "tamusite-blog-search",
  tags: ["ブログ", "検索", "ページネーション"],
  gherkin,
  // url / queryParams は Spec にある場合のみ転記する（無ければ両方とも省略）
  url: "/blog",
  queryParams: [{ key: "q", value: "react", description: "検索キーワード" }],
  createdAt: "2026-06-29 10:00:00",
  updatedAt: "2026-06-29 10:00:00",
};

export default testcase;
```

**③ 型チェックを実行する:**

```bash
pnpm --filter test-vault typecheck
```

> （`vp check` でリント＋フォーマットまで一括で見てもよい。）
> 型エラーがあれば内容をユーザーに報告する。エラーが無ければ、生成件数と出力先を伝えて完了する。

## 注意・禁止事項

- **Gherkin を勝手に書き換えない**。Spec に書かれた受け入れ条件をそのまま転記するのが原則。
  誤字レベルの明確な修正を超える編集（Scenario の追加・削除・文意変更）はしない。
- **出力ファイル名は Spec のファイル名と一致させる**（id と specId の整合のため）。
- **`runs` を捏造しない**。抽出時点では実行履歴は空。
- **`tokens` を product.ts に入れない**（test-vault の ProductFile には存在しないフィールド）。
- バックティックを含む文字列が万一必要になった場合のみ、配列 `.join("\n")` 形式に切り替える。
