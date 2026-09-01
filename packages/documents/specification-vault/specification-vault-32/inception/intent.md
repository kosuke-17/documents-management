# Intent: 文書整合性・障害可視化

- Case ID: `SPECVAULT-32`
- Status: Draft

```mermaid
flowchart LR
  A[意図: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## 解きたい課題

文書バンドルの欠落・ID不整合・投影欠落を検出し、利用者が機能単位で障害を確認できる状態を目指す。

## 成功条件

- `SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05`がstory、unit、design、testへ追跡できる。
- 不整合のある機能と原因を特定する。
- Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。

## 非スコープ

依存機能の再実装と、現行境界を越える追加実装。
