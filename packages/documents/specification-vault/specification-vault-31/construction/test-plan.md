# テスト計画: SpecificationとTestCaseの相互リンク

```mermaid
flowchart LR
  A[テスト: SpecificationとTestCaseの相互リンク] --> B[対応する文書へのリンクを開く]
  B --> C[相手文書へ移動するか未作成を明示する]
  C --> D[現行境界]
```

この図は左から右へ読み、SpecificationとTestCaseの相互リンクの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Test ID              | traces                | 実行方法                     | 期待結果                                                                      | 状態   |
| -------------------- | --------------------- | ---------------------------- | ----------------------------------------------------------------------------- | ------ |
| `SPECVAULT-31-TC-01` | `SPECVAULT-31-REQ-01` | 対応コード確認と受け入れ操作 | Specificationから`/testcase/by-specification/:documentId`へのリンクを生成する | 未実行 |
| `SPECVAULT-31-TC-02` | `SPECVAULT-31-REQ-02` | 対応コード確認と受け入れ操作 | TestCase側でspecificationIdを逆引きし、解決時は正準TestCase URLへ置換する     | 未実行 |
| `SPECVAULT-31-TC-03` | `SPECVAULT-31-REQ-03` | 対応コード確認と受け入れ操作 | 未解決の逆引きは無関係なケースへフォールバックせず未作成を表示する            | 未実行 |
| `SPECVAULT-31-TC-04` | `SPECVAULT-31-REQ-04` | 対応コード確認と受け入れ操作 | TestCaseのspecificationIdからSpecification正準URLへの戻りリンクを生成する     | 未実行 |

## 実行予定

型チェック、ビルド、既存テスト、文書検証、trace検証は検証担当が実測後に記録する。UIテストが存在しない操作は未実行として残す。

## 残余リスク

UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。

## 横断検証結果

2026-09-01に全32機能を対象として実行した。

- `pnpm documents:check`: 成功（65機能ドキュメント）
- 対象成果物の`vp check`: 成功（385ファイル、32個の`usecase.ts`）
- 必須12成果物・Mermaid・ID・更新日・trace検証: 成功（32機能、224工程Markdown）
- `pnpm typecheck`: 成功
- `pnpm test`: 成功（1ファイル、24テスト）
- `pnpm build`: 成功（2000 modules transformed）
- UI操作テスト: 未実行

ビルド成果物は約650.78 kBで、500 kBを超えるchunk警告が残る。機械検証の成功をUI受け入れ成功の代替にはしない。
