# 要件: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[要件: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Requirement ID        | 要件                                                                          | 実装根拠                                      |
| --------------------- | ----------------------------------------------------------------------------- | --------------------------------------------- |
| `SPECVAULT-31-REQ-01` | Specificationから`/testcase/by-specification/:documentId`へのリンクを生成する | `SpecificationDetail.tsx`の`testcaseVaultUrl` |
| `SPECVAULT-31-REQ-02` | TestCase側でspecificationIdを逆引きし、解決時は正準TestCase URLへ置換する     | `testcase-vault/App.tsx`                      |
| `SPECVAULT-31-REQ-03` | 未解決の逆引きは無関係なケースへフォールバックせず未作成を表示する            | `App.tsx`の`notFoundState`                    |
| `SPECVAULT-31-REQ-04` | TestCaseのspecificationIdからSpecification正準URLへの戻りリンクを生成する     | `TestCaseDetail.tsx`の`specificationPath`     |

## 制約

- UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
- READMEの依存順を越えて後続責務を取り込まない。
