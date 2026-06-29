# SpecVault

プロダクトの**仕様書**と**テストケース**を、プロダクトごとのデザイントークンで表示・管理する閲覧ツール群。仕様書はコード（TypeScript データファイル）として管理され、フロー図・Markdown・Gherkin を自前レンダリングで表示する。依存ライブラリは最小限（React のみ）。

pnpm モノレポで、2 つのアプリで構成される。

| アプリ            | パッケージ名 | 役割                                                                                        |
| ----------------- | ------------ | ------------------------------------------------------------------------------------------- |
| `apps/docs-vault` | `specvault`  | 仕様書ビューア。`specs/` 配下の TS データを読み込み、フロー図・Markdown・Gherkin を表示する |
| `apps/test-vault` | `test-vault` | Gherkin ベースのテストケース管理。仕様の受け入れ条件からテストを起こして実行履歴を管理する  |

## セットアップ

```bash
# 必要: Node.js 20+ / pnpm 9+
pnpm install
```

## 開発

```bash
# docs-vault（仕様書ビューア）を起動
pnpm dev

# test-vault を起動
pnpm --filter test-vault dev
```

## ビルド・型チェック

```bash
pnpm build              # docs-vault をビルド
pnpm typecheck          # 型チェック
pnpm --filter test-vault build
```

## 仕様書を追加する

仕様書は `apps/docs-vault/specs/<product-id>/` 配下の TypeScript ファイルとして管理する。`src/loader.ts` が `specs/*/product.ts` と `specs/*/*.ts` を自動で読み込むため、ファイルを置くだけで一覧に反映される。

- `product.ts` — プロダクト定義（名前・アイコン・デザイントークン）
- `<screen-id>.ts` — 画面ごとの仕様書（`SpecFile` 型に準拠）

型は `apps/docs-vault/src/schema.ts` / `src/types.ts` を参照。サンプルとして架空アプリ **Aurora**（`specs/aurora/`）を同梱しているので、クローン直後から表示を確認できる。

> **Note**: `specs/aurora/` 以外の `specs/` 配下は `.gitignore` で除外している。各自の仕様書はローカルで管理され、リポジトリには公開されない。

## ライセンス

[MIT](./LICENSE)
