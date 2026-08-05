# デザインシステム単一化（SSoT化）チェックリスト

> プロダクトごとにデザイントークンを当てる仕様を**完全に廃止**し、
> 単一のデザインシステムを **root の共有ワークスペース package** に昇格させて
> specification-vault / testcase-vault 両アプリへ適用する移行作業の、ゴール逆算チェックリスト。
>
> **状態: 完了**（PR #1 / branch `claude/access-check-rqylda`）

## 確定した方針

| 項目          | 決定内容                                                          |
| ------------- | ----------------------------------------------------------------- |
| 正となる値    | **testcase-vault のライトグラス調**を canonical とする            |
| root 昇格の形 | 共有ワークスペース package `packages/design-system` を新設        |
| 適用範囲      | specification-vault・testcase-vault の**両方**を root SSoT に統一 |

---

## ゴール（あるべき最終状態）

- [x] デザイントークンの**実値が存在する場所が `packages/design-system` の 1 箇所だけ**になっている
- [x] `ProductTokens` / `product.tokens` / `themeStyle()` という「プロダクト別テーマ」機構が**コードベースから消えている**
- [x] specification-vault・testcase-vault が**同一の値（ライトグラス）**で描画される
- [x] 両アプリが共有 package を import して値を参照している（直書き・重複定義なし）
- [x] `vp build` / typecheck が両アプリで通る

---

## 逆算ステップ（ゴール → 前提の順に整理、実行は下から上）

### G. 検証して確定させる

- [x] `pnpm install`（`vp install`）で workspace link を解決
- [x] specification-vault typecheck / build 成功
- [x] testcase-vault typecheck / build 成功
- [x] `git commit` & `git push -u origin claude/access-check-rqylda`

### F. testcase-vault を SSoT へ接続（前提: A 完了）

- [x] `constants.ts` の色定義（`colors` / `kwColor` / `statusColor` 系）を package から re-export に置換
- [x] `styles.css` を共有 `theme.css` の import に置換（body グラデ等は package 側へ）
- [x] `tailwind.config.ts` を共有 preset 利用に変更
- [x] `package.json` に `@specificationvault/design-system` を workspace 依存追加

### E. specification-vault を SSoT へ接続（前提: A 完了）

- [x] `utils/theme.ts` から `themeStyle()` を削除（`cx` は残す）
- [x] `App.tsx` の `style={themeStyle(product.tokens)}`（PC/モバイル 2 箇所）と import を削除
- [x] `types.ts` から `ProductTokens` を削除し `Product.tokens` を撤去
- [x] `schema.ts` の `ProductFile.tokens` を撤去
- [x] `specs/aurora/product.ts` から `tokens` フィールドを削除
- [x] `features/tokens/TokensView.tsx` を SSoT トークン表示に変更（`product.tokens` 依存を解消）
- [x] `constants.ts` の status 色を package の semantic から取得
- [x] `tailwind.config.ts` を共有 preset 利用に変更
- [x] `styles.css` を共有 `theme.css` の import に置換（`:root` 重複定義を撤去）
- [x] `package.json` に `@specificationvault/design-system` を workspace 依存追加

### D. ワークスペース登録（前提: A 完了）

- [x] `pnpm-workspace.yaml` の `packages` に `packages/*` を追加

### A. SSoT package を作る（最優先・他の全ステップの前提）

- [x] `packages/design-system/package.json`（name: `@specificationvault/design-system`, exports 定義）
- [x] `packages/design-system/tsconfig.json`
- [x] `src/tokens.ts` … `DesignTokens` 型 + ライトグラス値（`app-*` 全キー）
- [x] `src/semantic.ts` … 意味固定色（spec status / test status / gherkin keyword）
- [x] `src/preset.ts` … Tailwind preset（`app.*` → `var(--*)` / fonts / radius / shadow）
- [x] `src/theme.css` … `:root` 変数 + font import + base reset + body グラデ + scrollbar + keyframes
- [x] `src/index.ts` … barrel（tokens / semantic / cx を集約）

---

## 追加で実施（作り込み・仕上げ）

### グラスモーフィズム（specification-vault をライトグラスへ作り込み）

- [x] `theme.css` に共有ユーティリティ `.glass` / `.glass-card` を追加（半透明 + `backdrop-filter`）
- [x] surface/card の透過率を glass 向けに調整（`tokens.ts` と `:root` を同期）
- [x] サイドバー・各ヘッダー・詳細パネル・フローツールバー・ノードパネルを `.glass` 化
- [x] 全画面コンテナを `bg-transparent` にして body グラデーションを透かす
- [x] 検索ボックス・モバイルカードを `.glass-card` 化
- [x] Playwright で実画面のスクリーンショット確認

### デモ表示の堅牢化

- [x] 既定プロダクトを「最初に読み込まれたプロダクト」に変更（特定 id 直書きだと未同梱環境で参照エラーになるため）

### ドキュメント追従

- [x] `apps/specification-vault/DESIGN.md` を SSoT 前提に全面改訂
- [x] 本チェックリストの完了反映
- [x] `CLAUDE.md` / `AGENTS.md` に SSoT を反映
- [x] ローカル product.ts 移行用スクリプト `scripts/strip-product-tokens.mjs` を追加

---

## 利用者の手元作業（ローカルのみ・リポジトリ外）

`.gitignore` 済みのローカル product.ts（`specs/lumis/` `forge/` など）に旧 `tokens`
が残っていると、型の余剰プロパティエラーになる。一度だけ次を実行して移行する。

```bash
node scripts/strip-product-tokens.mjs          # dry-run（対象を確認）
node scripts/strip-product-tokens.mjs --write  # 実際に削除
```

---

## 残りの後続候補（任意）

- testcase-vault コンポーネント内に散在する一回限りの inline hex の全置換（視覚回帰防止のため、現状は定義の一元化に留めている）
- specification-vault の Gherkin ブロック配色（「テーマ非依存の固定値」のため現状維持）
