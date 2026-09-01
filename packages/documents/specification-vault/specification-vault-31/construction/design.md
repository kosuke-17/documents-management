# 設計: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[設計: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## コンポーネント責務

- `SPECVAULT-31-DES-01` (`SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04`): `apps/specification-vault/src/features/specification/SpecificationDetail.tsx` が入口と状態を担う。
- `SPECVAULT-31-DES-02` (`SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が表示・変換・検証の一部を担う。
- `SPECVAULT-31-DES-03` (`SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx` が表示・変換・検証の一部を担う。
- `SPECVAULT-31-DES-04` (`SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04`): `apps/specification-vault/src/testcase-vault/loader.ts` が表示・変換・検証の一部を担う。

## 制御フロー

1. 対応する文書へのリンクを開く。
2. 入力と現在状態を評価する。
3. 相手文書へ移動するか未作成を明示する。
4. 現行境界を明示する。

## 失敗境界

UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
