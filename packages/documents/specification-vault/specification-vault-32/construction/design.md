# 設計: 文書整合性・障害可視化

```mermaid
flowchart LR
  A[設計: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## コンポーネント責務

- `SPECVAULT-32-DES-01` (`SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05`): `apps/specification-vault/src/documents.ts` が入口と状態を担う。
- `SPECVAULT-32-DES-02` (`SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05`): `apps/specification-vault/src/loader.ts` が表示・変換・検証の一部を担う。
- `SPECVAULT-32-DES-03` (`SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05`): `apps/specification-vault/src/testcase-vault/loader.ts` が表示・変換・検証の一部を担う。
- `SPECVAULT-32-DES-04` (`SPECVAULT-32-REQ-01` `SPECVAULT-32-REQ-02` `SPECVAULT-32-REQ-03` `SPECVAULT-32-REQ-04` `SPECVAULT-32-REQ-05`): `scripts/validate-document-bundles.mjs` が表示・変換・検証の一部を担う。

## 制御フロー

1. 文書検証を実行してアプリで障害を確認する。
2. 入力と現在状態を評価する。
3. 不整合のある機能と原因を特定する。
4. 現行境界を明示する。

## 失敗境界

Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。
