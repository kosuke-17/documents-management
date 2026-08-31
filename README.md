# SpecificationVault

コードベースから起こした**仕様書**と、そこから導出した**テストケース**を管理・閲覧するツール群。
仕様書もテストケースも TypeScript のデータファイルとして管理し、フロー図・Markdown・Gherkin を
自前レンダリングで表示する。

pnpm workspace の monorepo で、1 つの Vite アプリと 4 つの共有 package からなる。

| パス                       | パッケージ名                        | 役割                                                     | ポート |
| -------------------------- | ----------------------------------- | -------------------------------------------------------- | ------ |
| `apps/specification-vault` | `specification-vault`               | 仕様書とテストケースを統合して表示・管理する             | 5173   |
| `packages/domain`          | `@specificationvault/domain`        | ドメインモデルの SSoT（Document / documentId / Project） | —      |
| `packages/design-system`   | `@specificationvault/design-system` | デザイントークンの SSoT。両アプリが同じ見た目を共有する  | —      |
| `packages/onboarding`      | `@specificationvault/onboarding`    | 依存ゼロのスポットライト型オンボーディングツアー         | —      |

## セットアップ

```bash
# 必要: Node.js 20+ / pnpm 9+
pnpm install
```

## 開発

```bash
pnpm dev                  # 統合アプリを起動（5173）
pnpm dev:specification    # specification-vault のみ
pnpm dev:testcase         # 統合アプリを起動（互換エイリアス）
```

## ビルド・検証

```bash
pnpm typecheck            # tsc -b（統合アプリ）
pnpm check                # oxlint + oxfmt（vite-plus）
pnpm test                 # domain の単体テスト
pnpm build                # documentId 検証 → 両アプリをビルド
pnpm verify:ids           # documentId の欠落・重複・形式不正を検査
```

## ドキュメントの管理

仕様書は `apps/specification-vault/specifications/<projectId>/`、
テストケースは `apps/specification-vault/testcases/<projectId>/` に置く。
各ローダーが `import.meta.glob` で自動読み込みするため、ファイルを置くだけで一覧に反映される。

アプリの設計資料は `packages/docs/`、プロダクトの機能ドキュメントは
`packages/documents/<product>/<feature>/` に置く。
たとえば `packages/documents/okamu-agent/okamu-agent-1/` のように機能単位で整理する。

| ファイル         | 内容                                                                          |
| ---------------- | ----------------------------------------------------------------------------- |
| `project.ts`     | プロジェクト定義（`id` / `name` / `description` / `icon`）                    |
| `<screen-id>.ts` | 仕様書 1 件（`SpecificationFile` 型）／テストケース 1 件（`TestCaseFile` 型） |

デザイントークンはプロジェクトごとには持たない（`packages/design-system` が唯一の正）。

### documentId

各ドキュメントは `<PROJECT_KEY>-<連番>` 形式（例 `TAMUSITE-1`）の一意な `documentId` を持つ。
採番スコープは project 単位で、仕様とテストは**同一番号空間を共有する**。

```bash
node scripts/assign-document-ids.mjs --next tamusite   # 次に空いている documentId
node scripts/assign-document-ids.mjs --verify          # 全件検査
```

`documentId` の欠落・重複・形式不正はロード時に例外になる（アプリが起動しない）。

### 仕様とテストの紐付け

テストケースの `specificationId` に、対応する仕様の `documentId` を書く。
UI 上は双方向にリンクされる（仕様側からは `/testcase/by-specification/<documentId>` で逆引きする）。

## サンプルと非公開設定

サンプルとして架空アプリ **Aurora**（`specifications/aurora/`）を同梱しているので、
クローン直後から表示を確認できる。

> **Note**: `specifications/aurora/` 以外の `specifications/` 配下と `testcases/` 配下は
> `.gitignore` で除外している。各自の仕様書はローカルで管理され、リポジトリには公開されない。

## 依存

React / react-router-dom / lucide-react / Tailwind CSS。
フロー図（SVG）と Markdown パーサーは外部ライブラリを使わず自前実装している。

## ライセンス

[MIT](./LICENSE)
