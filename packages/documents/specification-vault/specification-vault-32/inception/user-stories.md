# ユーザーストーリー: 文書整合性・障害可視化

```mermaid
flowchart LR
  A[ストーリー: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-32-STORY-01`: 主要操作

- traces: `SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04`
- 利用者: 文書品質を管理する実装・運用担当者
- 価値: 文書検証を実行してアプリで障害を確認することで、不整合のある機能と原因を特定する。

## `SPECVAULT-32-STORY-02`: 境界を理解する

- traces: `SPECVAULT-32-REQ-05`
- 利用者: 実装・検証担当者
- 価値: Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。
