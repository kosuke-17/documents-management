# 実装ユニット: テストケース内容のセッション編集

```mermaid
flowchart LR
  A[ユニット: テストケース内容のセッション編集] --> B[タイトルまたはGherkinを編集して保存する]
  B --> C[同じセッション内の表示へ変更を反映する]
  C --> D[境界: 変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。]
```

この図は左から右へ読み、テストケース内容のセッション編集の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

| Unit ID                | traces                                                                                  | 責務                 | 実装                                                                                                                                                                                                                             | 状態     |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-24-UNIT-01` | `SPECVAULT-24-REQ-01` `SPECVAULT-24-REQ-02` `SPECVAULT-24-REQ-03` `SPECVAULT-24-REQ-04` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/App.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/GherkinEditor.tsx`<br>`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx` | 実装済み |
| `SPECVAULT-24-UNIT-02` | `SPECVAULT-24-REQ-01` `SPECVAULT-24-REQ-02` `SPECVAULT-24-REQ-03` `SPECVAULT-24-REQ-04` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                                                               | 承認済み |

## 実装境界

変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。
