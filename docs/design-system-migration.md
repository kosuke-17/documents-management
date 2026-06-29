# デザインシステム単一化（SSoT化）チェックリスト

> プロダクトごとにデザイントークンを当てる仕様を**完全に廃止**し、
> 単一のデザインシステムを **root の共有ワークスペース package** に昇格させて
> docs-vault / test-vault 両アプリへ適用する移行作業の、ゴール逆算チェックリスト。

## 確定した方針

| 項目          | 決定内容                                                   |
| ------------- | ---------------------------------------------------------- |
| 正となる値    | **test-vault のライトグラス調**を canonical とする         |
| root 昇格の形 | 共有ワークスペース package `packages/design-system` を新設 |
| 適用範囲      | docs-vault・test-vault の**両方**を root SSoT に統一       |

---

## ゴール（あるべき最終状態）

- [ ] デザイントークンの**実値が存在する場所が `packages/design-system` の 1 箇所だけ**になっている
- [ ] `ProductTokens` / `product.tokens` / `themeStyle()` という「プロダクト別テーマ」機構が**コードベースから消えている**
- [ ] docs-vault・test-vault が**同一の値（ライトグラス）**で描画される
- [ ] 両アプリが共有 package を import して値を参照している（直書き・重複定義なし）
- [ ] `vp build` / typecheck が両アプリで通る

---

## 逆算ステップ（ゴール → 前提の順に整理、実行は下から上）

### G. 検証して確定させる

- [ ] `pnpm install`（`vp install`）で workspace link を解決
- [ ] docs-vault typecheck / build 成功
- [ ] test-vault typecheck / build 成功
- [ ] `git commit` & `git push -u origin claude/access-check-rqylda`

### F. test-vault を SSoT へ接続（前提: A 完了）

- [ ] `constants.ts` の色定義（`colors` / `kwColor` / `statusColor` 系）を package から re-export に置換
- [ ] `styles.css` を共有 `theme.css` の import に置換（body グラデ等は package 側へ）
- [ ] `tailwind.config.ts` を共有 preset 利用に変更
- [ ] `package.json` に `@specvault/design-system` を workspace 依存追加

### E. docs-vault を SSoT へ接続（前提: A 完了）

- [ ] `utils/theme.ts` から `themeStyle()` を削除（`cx` は残す）
- [ ] `App.tsx` の `style={themeStyle(product.tokens)}`（PC/モバイル 2 箇所）と import を削除
- [ ] `types.ts` から `ProductTokens` を削除し `Product.tokens` を撤去
- [ ] `schema.ts` の `ProductFile.tokens` を撤去
- [ ] `specs/aurora/product.ts` から `tokens` フィールドを削除
- [ ] `features/tokens/TokensView.tsx` を SSoT トークン表示に変更（`product.tokens` 依存を解消）
- [ ] `constants.ts` の status 色を package の semantic から取得
- [ ] `tailwind.config.ts` を共有 preset 利用に変更
- [ ] `styles.css` を共有 `theme.css` の import に置換（`:root` 重複定義を撤去）
- [ ] `package.json` に `@specvault/design-system` を workspace 依存追加

### D. ワークスペース登録（前提: A 完了）

- [ ] `pnpm-workspace.yaml` の `packages` に `packages/*` を追加

### A. SSoT package を作る（最優先・他の全ステップの前提）

- [ ] `packages/design-system/package.json`（name: `@specvault/design-system`, exports 定義）
- [ ] `packages/design-system/tsconfig.json`
- [ ] `src/tokens.ts` … `DesignTokens` 型 + ライトグラス値（`app-*` 全キー）
- [ ] `src/semantic.ts` … 意味固定色（spec status / test status / gherkin keyword）
- [ ] `src/preset.ts` … Tailwind preset（`app.*` → `var(--*)` / fonts / radius / shadow）
- [ ] `src/theme.css` … `:root` 変数 + font import + base reset + body グラデ + scrollbar + keyframes
- [ ] `src/index.ts` … barrel（tokens / semantic / cx を集約）

---

## スコープ外（今回はやらない・後続候補）

- docs-vault の Gherkin ブロックの配色（DESIGN.md 上「テーマ非依存の固定値」のため現状維持）
- test-vault コンポーネント内に散在する一回限りの inline hex の全置換（視覚回帰防止のため定義の一元化に留める）
- docs-vault への本格的グラスモーフィズム（半透明 + backdrop blur）の作り込み
- `apps/docs-vault/DESIGN.md` の「プロダクト別トークン」記述の全面改訂（別途）
