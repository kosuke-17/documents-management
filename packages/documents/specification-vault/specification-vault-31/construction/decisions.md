# 判断記録: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[判断: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-31-DEC-01`: READMEの機能境界を採用する

- Status: Accepted
- 判断: SpecificationのdocumentIdとTestCaseのspecificationIdを使い、両アプリ間のリンクと逆引きを行う。
- 理由: 前提機能と後続機能を混ぜず独立して受け入れるため。

## `SPECVAULT-31-DEC-02`: 現行制約を状態へ反映する

- Status: Accepted
- 判断: StatusをPartialとし、UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
- 理由: 未実装または部分実装を完成済みと誤認させない。
