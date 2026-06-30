---
name: extract-spec
description: >
  コードベースから選択した画面（ページ）の仕様書を生成し、SpecVault の specs/ ディレクトリに追加するスキル。
  ユーザーが「仕様を生成したい」「スペックを作りたい」「画面を仕様化したい」「/extract-spec」と言ったとき、
  または /discover-screens 実行後に「これらの画面を仕様化して」と言ったときに使う。
  必ず /discover-screens で screens-inventory.json を作成してから実行すること。
  対象スコープは画面（ページ・ルート）のみ。内部実装（コンポーネント・フック・コントローラー等）は仕様書に記述しない。
---

# extract-spec

`screens-inventory.json` で発見済みの**画面**を選んで仕様書を生成し、`apps/specvault/specs/<productId>/` に追加する。

## 仕様化の対象スコープ

**対象**: 画面（ルートに対応するページ）のみ。

**対象外**: 内部実装（コンポーネント・フック・コントローラー・モデルなど）は仕様書に記述しない。仕様書はユーザー視点の言葉のみで構成する。

## 呼び出し方

```
/extract-spec --target <パス> --product <productId> --screens "<id1,id2,...>"
```

オプション:

- `--target`: 対象コードベースのルートパス（絶対または相対）
- `--product`: productId スラグ（小文字・ハイフン可・スペース不可）
- `--screens`: `/discover-screens` で出力された画面 id をカンマ区切りで指定
- `--dry-run`: ファイルに書き込まずプレビューだけ表示する

例:

```
/extract-spec --target ~/okamu-agent --product okamu-agent --screens "session-list,chat"
```

## 手順

### Step 1 — 引数を解析

ユーザーメッセージから以下を抽出する:

- `targetPath`（`--target` の後）
- `productId`（`--product` の後）
- `screenIds`（`--screens` の後、カンマで分割）
- `dryRun`（`--dry-run` が含まれる場合 true）

### Step 2 — インベントリを読み込む

以下のファイルを読む:
`$SCRATCHPAD/screens-inventory.json`

ファイルが見つからない場合は「先に `/discover-screens <targetPath>` を実行してください」と伝えて中断する。

`screenIds` を `inventory.screens[].id` と照合し、マッチしなかった id があれば報告してから、マッチしたものだけで続行する。

### Step 3 — プロダクトの存在確認

以下を並列で確認する:

- `apps/specvault/specs/<productId>/product.ts` が存在するか
- `apps/specvault/src/types.ts` の `ProductId` Union 型に `productId` が含まれるか

判定パターン:

| product.ts | types.ts   | 対応                                             |
| ---------- | ---------- | ------------------------------------------------ |
| 存在する   | 存在する   | Spec のみ追加。Product 生成スキップ              |
| 存在しない | 存在しない | Product + Spec を生成。**types.ts も更新が必要** |
| 存在しない | 存在する   | 異常状態。ユーザーに確認を求めて中断             |
| 存在する   | 存在しない | 異常状態。ユーザーに確認を求めて中断             |

**新規プロダクトの場合（isNewProduct = true）:**

Workflow 実行前に以下をユーザーに提示して確認を取る:

```
⚠️  新しいプロダクト "<productId>" を追加します。
    specs/<productId>/product.ts を新規作成し、types.ts の ProductId 型も更新します。

    types.ts の変更:
    - 変更前: export type ProductId = "aurora" | "forge" | "lumis";
    - 変更後: export type ProductId = "aurora" | "forge" | "lumis" | "<productId>";

    続けますか？ (y/n)
```

確認を得てから Step 4 へ進む。

### Step 4 — extract-spec Workflow を実行する

以下の Workflow を起動する:
`.claude/skills/extract-spec/scripts/extract-spec-workflow.js`

args に渡す値:

```json
{
  "targetPath": "<絶対パスに解決したもの>",
  "productId": "<productId>",
  "screens": [<インベントリからマッチした画面情報の配列>],
  "productSuggestion": "<inventory.productSuggestion>",
  "isNewProduct": "<boolean>"
}
```

Workflow の各エージェントには以下を指示すること:

- 画面のソースコードを読んで SpecFile を生成する
- `content` の Markdown に以下のセクションを含める:
  - `## 概要`: 画面の役割・対応 URL を平易な日本語で記述する
  - `## 画面構成`: ユーザーが目にする UI エリアを **機能ブロックの箇条書き** で列挙する
  - `## ユーザーアクション`: ユーザーが行える操作を平易な日本語で列挙する
  - `## 受け入れ条件`: Gherkin 形式（Feature / Scenario / Given / When / Then）
- SpecFile の `url`（対応画面のパス）と `queryParams`（クエリパラメータ）を設定する:
  - `url`: ルート定義から導いたパス（例 `/`, `/career/mandala`, `/blog/:id`）。動的セグメントは `:id` 形式で残す。
  - `queryParams`: `{ key, value, description }` の配列。コード（ルート定義・`useSearchParams`・`URLSearchParams`・`router.query`・`$_GET` など）から読み取る。
    `key`=パラメータ名、`value`=既定値や代表例、`description`=用途の平易な日本語説明。
  - インベントリの画面情報に `url` / `queryParams` が含まれていればそれを優先して使う。
  - url が判別できなければ省略可。クエリパラメータが無ければ `queryParams` は空配列または省略でよい。
  - **注意**: `url` / `queryParams` は構造化フィールドであり、`content` の Markdown 本文には URL を技術的に列挙し直さない（概要での自然な言及に留める）。

**仕様書の記述ルール（エージェントへの厳守事項）:**

```
【禁止】エンジニア専門用語を仕様書に書かない:
  - コンポーネント名・フック名・クラス名・メソッド名・関数名
  - ファイルパス・import パス
  - 「Server Component」「hook」「blade」「controller」「model」
    「useEffect」「useState」「render」など技術スタック固有の用語

【禁止】画面構成をコンポーネントツリーやコードパスで書かない:
  NG例: Layout ├─ Header └─ HeroSection
  OK例:
  - ページ上部のナビゲーションバー
  - プロフィールカード（写真・名前・説明文）
  - タブ切り替えエリア（プロフィール / エージェント）

【必須】ユーザーが画面を使う視点だけで記述する:
  NG例: API 通信・複数フック・コンポーネント呼び出しあり
  OK例: キーワード入力で結果がリアルタイムに絞り込まれる

【必須】画面構成は箇条書きで、ユーザーが目にする UI 要素の名前で書く:
  例: 検索バー、記事一覧、ページネーション、送信ボタン、エラーメッセージ欄
```

### Step 5 — プレビューを表示して確認を取る

Workflow 完了後、以下を表示する:

- 生成された Spec の件数
- 各 Spec のタイトルとカテゴリ
- 新規 Product エントリが含まれるかどうか

「ファイルに書き込みますか？ (y/n)」と聞く。

`--dry-run` の場合はここで終了する。

### Step 6 — specs/ に書き込む

ユーザーが確認した場合:

**① types.ts を先に編集する（新規プロダクトのみ）:**

`apps/specvault/src/types.ts` の `ProductId` Union 型に productId を追記する。

**② product.ts を作成する（新規プロダクトのみ）:**

`apps/specvault/specs/<productId>/product.ts` を新規作成する。

**③ 各 Spec ファイルを作成する:**

`apps/specvault/specs/<productId>/<screen-id>.ts` を 1 ファイルずつ作成する。

SpecFile の `content` は必ず配列 `.join("\n")` 形式で書く（バックティックエスケープバグ防止）:

```typescript
content: [
  "## 概要",
  "",
  "説明文...",
].join("\n"),
```

`url` / `queryParams` がある場合は構造化フィールドとして併記する（値が無ければ省略）:

```typescript
const spec: SpecFile = {
  // ...title / category / tags / status / updatedAt ...
  url: "/career/mandala",
  queryParams: [
    { key: "area", value: "3", description: "詳細を開く領域番号（1-9、省略時は先頭）" },
  ],
  content: [
    // ...
  ].join("\n"),
  usecases: [
    // ...
  ],
};
```

**④ 型チェックを実行する:**

```bash
vp check
```

型エラーがあればその内容をユーザーに報告する。エラーがなければ完了を伝える。
