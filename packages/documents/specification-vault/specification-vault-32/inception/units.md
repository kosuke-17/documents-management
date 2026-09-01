# 実装ユニット: 文書整合性・障害可視化

```mermaid
flowchart LR
  A[ユニット: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Unit ID                | traces                                                                                                        | 責務                 | 実装                                                                                                                                                                                          | 状態     |
| ---------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-32-UNIT-01` | `SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05` | 現行機能の主要処理   | `apps/specification-vault/src/documents.ts`<br>`apps/specification-vault/src/loader.ts`<br>`apps/specification-vault/src/testcase-vault/loader.ts`<br>`scripts/validate-document-bundles.mjs` | 部分実装 |
| `SPECVAULT-32-UNIT-02` | `SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                                            | 承認済み |

## 実装境界

Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。
