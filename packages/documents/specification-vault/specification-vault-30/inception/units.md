# 実装ユニット: TestCaseオンボーディング

```mermaid
flowchart LR
  A[ユニット: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Unit ID                | traces                                                            | 責務                 | 実装                                                                                                                                                                                                     | 状態     |
| ---------------------- | ----------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-30-UNIT-01` | `SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/onboarding.ts`<br>`apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` | 実装済み |
| `SPECVAULT-30-UNIT-02` | `SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                                       | 承認済み |

## 実装境界

ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
