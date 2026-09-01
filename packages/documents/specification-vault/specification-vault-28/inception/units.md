# 実装ユニット: TestCaseキーボード操作

```mermaid
flowchart LR
  A[ユニット: TestCaseキーボード操作] --> B[ショートカットまたは上下キーを押す]
  B --> C[目的のタブ・新規ケース・一覧項目へ移動する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseキーボード操作の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Unit ID                | traces                                                            | 責務                 | 実装                                                                                                                                      | 状態     |
| ---------------------- | ----------------------------------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-28-UNIT-01` | `SPECVAULT-28-REQ-01` `SPECVAULT-28-REQ-02` `SPECVAULT-28-REQ-03` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` | 実装済み |
| `SPECVAULT-28-UNIT-02` | `SPECVAULT-28-REQ-01` `SPECVAULT-28-REQ-02` `SPECVAULT-28-REQ-03` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                        | 承認済み |

## 実装境界

ショートカットはwindow単位で処理し、入力中はEscape以外をアプリ操作へ流さない。
