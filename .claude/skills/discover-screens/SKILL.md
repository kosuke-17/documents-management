---
name: discover-screens
description: >
  対象のコードベースを探索して、SpecificationVault に仕様書として登録できる画面（ページ）の一覧を生成するスキル。
  ユーザーが「画面を洗い出したい」「コードベースの仕様化を始めたい」「どんな画面があるか調べたい」「/discover-screens」と言ったときに使う。
  Next.js / React Router / Expo / Laravel / ColdFusion など各種 Web フレームワークに対応する。
  必ず /extract-specification の前にこのスキルを実行すること。
---

# discover-screens

対象コードベースを走査し、SpecificationVault 仕様化に使う `screens-inventory.json` を生成する。

## 仕様化の対象スコープ

**対象（画面）**: ユーザーがナビゲートする単位。ルートに対応するページファイル、または SPA における主要なビュー。

**対象外（実装の部品）**: 画面を構成する内部ロジック（コンポーネント・フック・コントローラー・モデルなど）は仕様化の対象外。仕様書にも記述しない。

## 呼び出し方

```
/discover-screens <対象コードベースのパス>
```

例:

```
/discover-screens ~/okamu-agent
```

## 出力フォーマット

```json
{
  "detectedFramework": "React Router v7",
  "appStyle": "multi-screen",
  "projectSuggestion": {
    "id": "myapp",
    "name": "My App",
    "description": "Brief description inferred from README/package.json",
    "icon": "◆"
  },
  "screens": [
    {
      "id": "session-list",
      "name": "セッション一覧",
      "filePaths": ["web/src/pages/SessionListPage.tsx"],
      "category": "ナビゲーション・会話管理",
      "estimatedComplexity": "medium",
      "keyInteractions": ["新規チャット作成", "セッション選択", "セッション削除"],
      "url": "/",
      "queryParams": [{ "key": "filter", "value": "active", "description": "一覧の絞り込み状態" }],
      "notes": "ルート '/' に対応。"
    }
  ]
}
```

- `appStyle`: ルーターあり → `"multi-screen"` / ルーターなし SPA → `"single-screen"`
- `estimatedComplexity`: `low | medium | high` — /extract-specification のバッチサイズの目安に使う
- `keyInteractions`: ユーザーが行える操作を平易な言葉で列挙（実装詳細は含めない）
- `url`: この画面が対応するルートのパス（例 `/`, `/career/mandala`, `/blog/:id`）。動的セグメントは `:id` 形式で残す。取得できなければ省略可。
- `queryParams`: 画面が参照するクエリパラメータの配列 `[{ key, value, description }]`。無ければ空配列または省略。

## 手順

### Step 1 — フレームワーク検出

以下のファイルを並列で確認する:

**Node.js 系:**

- `<targetPath>/package.json`（top-level）
- `<targetPath>/web/package.json`（モノレポの場合）
- `<targetPath>/src/App.tsx` または `<targetPath>/web/src/App.tsx` または `<targetPath>/app/layout.tsx`

**PHP 系:**

- `<targetPath>/composer.json`（`require` に `laravel/framework` があれば Laravel）
- `<targetPath>/routes/web.php`（Laravel のルート定義ファイル、存在確認のみ）

**ColdFusion:**

- `<targetPath>/Application.cfm` または `<targetPath>/Application.cfc` の存在確認
- トップレベルの `*.cfm` ファイルの存在確認

**README:**

- `<targetPath>/README.md`（先頭 50 行）

フレームワーク判定表:

| 検出条件                                                                    | フレームワーク                                          |
| --------------------------------------------------------------------------- | ------------------------------------------------------- |
| `package.json` に `next`                                                    | Next.js（`pages/` → pages router、`app/` → App Router） |
| `package.json` に `react-router-dom`                                        | React Router v5/v6/v7                                   |
| `package.json` に `expo` または `@react-navigation/native`                  | Expo / React Native                                     |
| `composer.json` に `laravel/framework`                                      | Laravel                                                 |
| `Application.cfm` / `Application.cfc` が存在する、または `*.cfm` が多数ある | ColdFusion                                              |
| `package.json` に `react` のみ、上記なし                                    | React SPA (no router)                                   |

**Laravel / ColdFusion を検出した場合:**

自動収集は行わず、以下を表示して中断する:

```
検出されたフレームワーク: Laravel

このフレームワークは画面ファイルの自動収集に対応していません。
仕様化したい画面のファイルパスを手動で指定してください。

例:
/discover-screens /path/to/project --files "resources/views/login.blade.php,resources/views/dashboard.blade.php"
```

### Step 2 — 画面ファイルの収集（ページのみ）

**ルーターあり (multi-screen) の場合 — pages/ または screens/ のみを対象とする:**

| フレームワーク     | 収集方法                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------ |
| Next.js pages/     | `find <targetPath>/pages -name "*.tsx" -o -name "*.jsx" \| grep -v _`                      |
| Next.js App Router | `find <targetPath>/app -name "page.tsx"`                                                   |
| React Router       | App.tsx の `<Route>` 定義を読んで element に渡されているコンポーネントのファイルを特定する |
| Expo               | `grep -r "Stack.Screen\|Tabs.Screen" <targetPath>/src --include="*.tsx" -l`                |

内部ロジックのディレクトリ（`components/`, `hooks/`, `utils/`, `lib/` など）配下のファイルは収集しない。

**ルーターなし (single-screen SPA) の場合:**

- App.tsx（またはエントリポイント相当のファイル）を 1 件だけリストに含める。
- 内部実装ファイルは収集しない。

### Step 3 — 各画面ファイルを読んで情報を推定（並列）

各画面ファイルの全体（または先頭 150 行）を読んで以下を推定する。
**実装の内部詳細（関数名・クラス名・ライブラリ名など）は記録しない。**

- **画面名**: ルート定義・ファイル名・ページタイトル等から推定した日本語の画面名
- **keyInteractions**: ユーザーが行える操作を平易な言葉で列挙
  - ボタン・フォーム・リンク・モーダルなど、ユーザー操作の観点で記述する
  - 「○○関数を呼び出す」「○○コンポーネントを描画する」のような実装視点の記述は禁止
- **estimatedComplexity**:
  - `low`: 情報表示のみ、ユーザー操作なし or 1 種類
  - `medium`: フォーム入力・一覧絞り込み・タブ切り替えなど複数操作
  - `high`: 複数フォーム・複数画面遷移分岐・動的データ更新が組み合わさる
- **url**: この画面が対応するルートのパス。ルート定義（`<Route path>` / Next.js のファイルパス / `Stack.Screen name` / `routes/web.php` など）から導く。動的セグメントは `:id` 形式で残す（例 `/blog/:id`）。判別できなければ省略する。
- **queryParams**: 画面が読み取るクエリパラメータがあれば `[{ key, value, description }]` で列挙する。
  - 取得元の例: `useSearchParams` / `URLSearchParams` / `router.query` / `$_GET` / `<cfparam name="url.xxx">` など。
  - `key`=パラメータ名、`value`=既定値や代表例、`description`=用途の平易な日本語説明。無ければ空配列。

### Step 4 — プロジェクトメタデータを推定

`package.json` / `composer.json` の name フィールドと README の先頭行から:

- `id`: アプリ名の lowercase slug
- `name`: 表示名
- `description`: 一行の日本語説明

### Step 5 — 出力

`screens-inventory.json` を書き出す:
`$SCRATCHPAD/screens-inventory.json`

ターミナルにサマリを表示する:

```
検出されたフレームワーク: React Router v7
アプリ種別: multi-screen
プロジェクト候補: okamu-agent (okamu-agent)

## 発見した画面（2件）

| # | 画面名 | URL | ファイル | カテゴリ | 複雑度 |
|---|--------|-----|----------|----------|--------|
| 1 | セッション一覧 | / | web/src/pages/SessionListPage.tsx | ナビゲーション・会話管理 | medium |
| 2 | チャット画面 | /chat/:id | web/src/pages/ChatPage.tsx | チャット・メッセージング | high |

## 次のステップ
/extract-specification --target <targetPath> --project okamu-agent --screens "session-list,chat"
```
