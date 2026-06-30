# Vault raw データ一元管理 — 要件定義

> docs-vault（仕様書）と test-vault（テストケース）が**別々に持っている raw データ**を、
> 単一ソースに集約して一元管理する。デザインシステムを `packages/design-system` に
> SSoT 化したのと同じ思想を、**データ契約**にも適用する。
>
> **状態: 要件定義（実装前）**
> **対象ブランチ: `claude/vault-raw-data-consolidation-37w03e`**

---

## 背景 / 現状（事実ベース）

| 観点 | docs-vault | test-vault |
| --- | --- | --- |
| raw データ置き場 | `apps/docs-vault/specs/<product>/` | `apps/test-vault/testcases/<product>/` |
| ファイル形式 | `.ts` + `export default {...}` | `.ts` + `export default {...}`（**同一**） |
| ロード方法 | Vite `import.meta.glob`（eager） | Vite `import.meta.glob`（eager）（**同一**） |
| スキーマ定義 | `docs-vault/src/schema.ts` | `test-vault/src/schema.ts`（**重複**） |
| プロダクト定義 | `specs/<p>/product.ts` | `testcases/<p>/product.ts`（**同製品が二重定義**） |
| id 規約 | パス由来 `aurora/auth-flow.ts → aurora-auth-flow` | 同左。spec を指す `specId` は自由文字列・検証なし |
| Git 追跡 | aurora のみ追跡（他は ignore） | `testcases/` 丸ごと ignore（**方針が別**） |

**重要な気づき:** ファイル「形式」はすでに両 vault で揃っている（`.ts` + `export default` + `import.meta.glob`）。
よって**形式変更は本件のスコープ外**。本質は「置き場所・スキーマ・連携キー」の不統一にある。

---

## 確定した方針（要件定義の合意事項）

| 項目 | 決定内容 |
| --- | --- |
| ファイル形式 | **`.ts` + `export default` を維持**（変更しない） |
| 編集主体 | **AI スキル / 自動生成**（extract-spec / extract-testcases 等） |
| 解決する課題 | ①編集場所の一本化 ②重複の解消 ③spec↔test 連携 |
| 配置戦略 | **トップレベルに `data/` を新設**し product 単位で spec / test を同居 |
| スキーマ | **`packages/vault-schema`（仮）に集約**し両アプリが参照（SSoT） |
| 連携キー | `testcase.specId` を**必須化＋ロード時検証**（実在 spec を指すこと） |

### 形式を `.ts` のまま維持する理由
- 既存スキルがすでに `.ts` を生成 → 移行コストゼロ
- 型が効くので AI 生成物の検証が `tsc` で完結（JSON/YAML は別途バリデータが必要）
- Vite `import.meta.glob` でそのまま読める

---

## ゴール（あるべき最終状態）

### 1. 単一ソースのディレクトリ構成

```
data/
  <product>/
    product.ts          ← プロダクト定義は 1 つだけ（二重定義を解消）
    specs/
      <spec>.ts         ← docs-vault が読む仕様書
    tests/
      <spec>.ts         ← test-vault が読むテストケース（同名で対応が物理的に見える）
```

- 両アプリの `import.meta.glob` 参照先を `data/` に向ける。
- `product.ts` は 1 製品 1 ファイル（現状の docs/test 二重定義を統合）。

### 2. スキーマの SSoT 化

```
packages/vault-schema/   ← SpecFile / TestCaseFile / ProductFile / 共通 types を 1 か所に
```

- `docs-vault/src/schema.ts` と `test-vault/src/schema.ts` の重複を解消。
- `ProductFile` の食い違い（docs: `description`/`icon` 必須 / test: 任意）を統一仕様に確定。
- 共通の `types.ts`（`NodeType` / `QueryParam` / `RunStatus` 等）も集約。
- `loader.ts` の共通部分も可能なら共有化。

### 3. spec↔test 連携の契約

- spec の id はパス由来 `<product>-<filename>`（現状どおり）。
- `testcase.specId` を**必須**にし、`<product>-<filename>` 形式の spec id と**一致必須**。
- ロード時（または build/CI 時）に**全 `specId` が実在する spec を指すか検証**。
  片方を変更・削除したら orphan として検知できる。

### 4. 公開 / .gitignore ポリシーの統一

- `data/` 配下のサンプル（aurora）は追跡、それ以外の実データは非公開、という方針を
  両 vault で**1 本のルール**に統一する。

---

## ゴール逆算チェックリスト（実装フェーズ用）

- [ ] `packages/vault-schema` を新設し、`SpecFile` / `TestCaseFile` / `ProductFile` / 共通 types を定義
- [ ] `ProductFile` の統一仕様を確定（必須/任意フィールド）
- [ ] `data/<product>/{product.ts, specs/, tests/}` 構成を新設し、既存 aurora データを移設
- [ ] `product.ts` の二重定義を統合（1 製品 1 ファイル）
- [ ] docs-vault の `loader.ts` を `data/*/specs/*.ts` 参照に変更
- [ ] test-vault の `loader.ts` を `data/*/tests/*.ts` 参照に変更
- [ ] `testcase.specId` を必須化し、ロード時検証ロジックを追加（orphan 検知）
- [ ] `.gitignore` を `data/` 基準の統一ポリシーに更新
- [ ] 既存スキル（extract-spec / extract-testcases / discover-screens）の出力先・id 規約を新構成に追従
- [ ] 両アプリのビルド・型チェックが通ることを確認
- [ ] `CLAUDE.md` / 各 `DESIGN.md` のパス記述を更新

---

## やらないこと（スコープ外）

- ファイル形式の変更（JSON / YAML / Markdown frontmatter への移行）— `.ts` を維持
- データ編集 UI / 非エンジニア向けエディタの提供
- spec とテストの内容そのものの再設計（移設のみ、中身は不変）

---

## 未決定 / 実装時に詰める論点

- `packages/vault-schema` の最終パッケージ名（`@specvault/vault-schema` 等）
- `specId` 検証を「ロード時 throw」にするか「警告ログ」にするか（DX とのバランス）
- `data/` 配下の追跡対象（サンプルのみ追跡 / 全追跡）の最終線引き
