# 実装ユニット: 手動確認履歴と進捗表示

```mermaid
flowchart LR
  A[ユニット: 手動確認履歴と進捗表示] --> B[シナリオを確認して履歴タブを開く]
  B --> C[確認時刻・範囲・ステップ結果と一覧進捗を見る]
  C --> D[境界: 履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。]
```

この図は左から右へ読み、手動確認履歴と進捗表示の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

| Unit ID                | traces                                                                                  | 責務                 | 実装                                                                                                                                                                                                                            | 状態     |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-26-UNIT-01` | `SPECVAULT-26-REQ-01` `SPECVAULT-26-REQ-02` `SPECVAULT-26-REQ-03` `SPECVAULT-26-REQ-04` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestRunHistory.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` | 実装済み |
| `SPECVAULT-26-UNIT-02` | `SPECVAULT-26-REQ-01` `SPECVAULT-26-REQ-02` `SPECVAULT-26-REQ-03` `SPECVAULT-26-REQ-04` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                                                              | 承認済み |

## 実装境界

履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。
