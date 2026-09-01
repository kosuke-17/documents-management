# Intent: SpecificationとTestCaseの相互リンク

- Case ID: `SPECVAULT-31`
- Status: Partial

```mermaid
flowchart LR
  A[意図: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## 解きたい課題

SpecificationのdocumentIdとTestCaseのspecificationIdを使い、両アプリ間のリンクと逆引きを行う。

## 成功条件

- `SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04`がstory、unit、design、testへ追跡できる。
- 相手文書へ移動するか未作成を明示する。
- UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。

## 非スコープ

依存機能の再実装と、現行境界を越える追加実装。
