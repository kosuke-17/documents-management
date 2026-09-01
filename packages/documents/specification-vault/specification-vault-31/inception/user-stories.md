# ユーザーストーリー: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[ストーリー: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-31-STORY-01`: 主要操作

- traces: `SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03`
- 利用者: 仕様と受け入れ条件を往復する利用者
- 価値: 対応する文書へのリンクを開くことで、相手文書へ移動するか未作成を明示する。

## `SPECVAULT-31-STORY-02`: 境界を理解する

- traces: `SPECVAULT-31-REQ-04`
- 利用者: 実装・検証担当者
- 価値: UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
