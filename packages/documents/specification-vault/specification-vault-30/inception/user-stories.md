# ユーザーストーリー: TestCaseオンボーディング

```mermaid
flowchart LR
  A[ストーリー: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-30-STORY-01`: 主要操作

- traces: `SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02`
- 利用者: TestCase Vaultを初めて使う利用者
- 価値: オンボーディングツアーを開始することで、プロジェクト・検索・一覧・新規作成・再実行方法を理解する。

## `SPECVAULT-30-STORY-02`: 境界を理解する

- traces: `SPECVAULT-30-REQ-03`
- 利用者: 実装・検証担当者
- 価値: ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
