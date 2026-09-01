# 実装ユニット: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[ユニット: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Unit ID                | traces                                                                                  | 責務                 | 実装                                                                                                                                                                                                                                                                                    | 状態     |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-31-UNIT-01` | `SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04` | 現行機能の主要処理   | `apps/specification-vault/src/features/specification/SpecificationDetail.tsx`<br>`apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx`<br>`apps/specification-vault/src/testcase-vault/loader.ts` | 実装済み |
| `SPECVAULT-31-UNIT-02` | `SPECVAULT-31-REQ-01` `SPECVAULT-31-REQ-02` `SPECVAULT-31-REQ-03` `SPECVAULT-31-REQ-04` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                                                                                                                      | 承認済み |

## 実装境界

UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
