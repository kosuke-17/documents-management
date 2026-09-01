# 実装ユニット: TestCaseモバイル一覧・詳細切替

```mermaid
flowchart LR
  A[ユニット: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Unit ID                | traces                                                                                  | 責務                 | 実装                                                                                                                                                                                                                                                                                                  | 状態     |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-29-UNIT-01` | `SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/hooks/useIsMobile.ts`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` | 実装済み |
| `SPECVAULT-29-UNIT-02` | `SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                                                                                                                                    | 承認済み |

## 実装境界

判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
