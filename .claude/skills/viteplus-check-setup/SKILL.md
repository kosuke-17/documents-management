---
name: viteplus-check-setup
description: >
  vite-plus（vp）プロジェクトに oxlint + oxfmt を使ったリント・フォーマット環境を一括セットアップするスキル。
  ユーザーが「vite-plus でリンターとフォーマッターをセットアップして」「lint/fmt の設定を追加して」
  「vp check を使えるようにして」「/viteplus-check-setup」と言ったときに使う。
  モノレポ・シングルアプリ両方に対応する。
---

# viteplus-check-setup

vite-plus 内蔵の `oxlint`（リンター）と `oxfmt`（フォーマッター）を `vp check` で一括実行できるよう設定する。

## 呼び出し方

```
/viteplus-check-setup
/viteplus-check-setup --path <対象ルートパス>
```

オプション:

- `--path`: 対象プロジェクトのルートパス（省略時はカレントディレクトリ）

## 手順

### Step 1 — 引数解析とプロジェクト構造の把握

ユーザーメッセージから `--path` を抽出する。省略時は現在の作業ディレクトリを使う。

以下を並列で読み込む:

- ルートの `package.json`（`scripts`・`devDependencies` を確認）
- ルートの `vite.config.ts`（既存設定を確認）
- `pnpm-workspace.yaml` または `packages/` ディレクトリ（モノレポ判定）
- `apps/` または `packages/` 直下のディレクトリ一覧（ワークスペースパッケージの列挙）

判定事項:

| 確認項目                                                           | 判定結果の使い道                                                           |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `vite-plus` が devDependencies に存在するか                        | 存在しない場合は「`pnpm add -D vite-plus` を実行してください」と伝えて中断 |
| `pnpm-workspace.yaml` が存在するか                                 | モノレポ（`isMonorepo = true`）か否か                                      |
| 各ワークスペースパッケージの `vite.config.ts`                      | フレームワーク（React / Vue など）の検出                                   |
| ルートの `vite.config.ts` に `lint:` / `fmt:` ブロックが既にあるか | 上書き不要の場合はスキップ or マージ                                       |

フレームワーク検出ルール（各パッケージの `package.json` の `dependencies` を参照）:

- `react` が含まれる → oxlint プラグイン `"react"` を追加
- `vue` が含まれる → oxlint プラグイン `"vue"` を追加
- `typescript` が含まれる → oxlint プラグイン `"typescript"` を追加（ほぼ常に追加）

### Step 2 — 変更内容をユーザーに提示して確認

以下の変更予定を表示し、「このまま適用しますか？」と確認を取る。

```
【変更予定】
1. vite.config.ts（ルート）
   - fmt: { singleQuote: false, semi: true } を追加
   - lint: { plugins, options, overrides } を追加
   - staged: { "*": "vp check --fix" } を追加（未設定の場合のみ）

2. package.json（ルート）
   - scripts に check / check:fix / lint / lint:fix / fmt / fmt:fix を追加
```

モノレポかつ複数フレームワークが検出された場合は `overrides` の内容も示す。

### Step 3 — vite.config.ts を更新

ルートの `vite.config.ts` を読んで、`lint` ブロックと `fmt` ブロックを追加・マージする。

**シングルアプリの場合のテンプレート:**

```ts
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    singleQuote: false,
    semi: true,
  },
  lint: {
    plugins: ["typescript"], // React プロジェクトなら ["typescript", "react"] を追加
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
});
```

**モノレポの場合のテンプレート（`overrides` でパッケージごとに指定）:**

```ts
import { defineConfig } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    singleQuote: false,
    semi: true,
  },
  lint: {
    plugins: ["typescript"],
    options: {
      typeAware: true,
      typeCheck: true,
    },
    overrides: [
      {
        // React パッケージが含まれる場合
        files: ["apps/<パッケージ名>/**"],
        plugins: ["typescript", "react"],
      },
    ],
  },
});
```

既存の `lint` / `fmt` ブロックがある場合は**差分マージ**を行い、既存の設定を消さないこと。
`jsPlugins` のような既存エントリは保持する。

### Step 4 — package.json のスクリプトを追加

ルートの `package.json` を読んで、以下のスクリプトをまだ存在しない場合のみ追加する:

```json
{
  "scripts": {
    "check": "vp check",
    "check:fix": "vp check --fix",
    "lint": "vp lint",
    "lint:fix": "vp lint --fix",
    "fmt": "vp fmt",
    "fmt:fix": "vp fmt --fix"
  }
}
```

既存のスクリプトは変更しない。

### Step 5 — 動作確認

以下のコマンドを実行して結果を確認する:

```bash
pnpm check 2>&1 | tail -20
```

- エラー0（warning のみ）ならセットアップ成功として報告する
- フォーマット違反が検出された場合は `pnpm check:fix` を実行して自動修正する
- `error:` が含まれる場合は内容をユーザーに報告してトラブルシュートする

### Step 6 — 完了報告

以下を報告する:

```
✅ viteplus-check-setup 完了

設定済みコマンド:
  pnpm check        # フォーマット + リント + 型チェックを一括確認
  pnpm check:fix    # 上記を自動修正
  pnpm lint         # リントのみ
  pnpm lint:fix     # リントを自動修正
  pnpm fmt          # フォーマット確認のみ
  pnpm fmt:fix      # フォーマット自動修正

コミット時は staged フック（vp check --fix）が自動実行されます。
```

## 判断ルール

- **既存設定がある場合**: 上書きせずマージする。`fmt: {}` のような空オブジェクトは適切な値に補完する
- **vite-plus が見つからない場合**: インストール手順を案内して中断する（インストール自体は行わない）
- **`vite.config.ts` が存在しない場合**: 新規ファイルとして作成する（`defineConfig` の import 元は `"vite-plus"`）
- **apps/ または packages/ が複数ある場合**: 各ディレクトリの `package.json` を確認してフレームワークを個別検出し、`overrides` に反映する
- **TypeScript が未検出でも**: `"typescript"` プラグインはデフォルトで追加する（ほぼすべてのモダンプロジェクトで有効）

## トラブルシューティング

**`error: Formatting issues found` が出た場合:**
→ `pnpm fmt:fix` を実行してから再度 `pnpm check` を確認する。

**`error: Cannot find module 'vite-plus'` が出た場合:**
→ `pnpm add -D vite-plus` を実行してから再セットアップする。

**`typeCheck: true` で型エラーが大量に出た場合:**
→ まず `typeCheck: false` で設定して段階的に有効化することをユーザーに提案する。

**oxlint の警告が多すぎる場合:**
→ `lint.rules` に `"<rule-name>": "off"` を追加してプロジェクト固有のルールを調整するよう案内する。
