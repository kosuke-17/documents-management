# 判断記録: TestCaseオンボーディング

```mermaid
flowchart LR
  A[判断: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-30-DEC-01`: READMEの機能境界を採用する

- Status: Accepted
- 判断: TestCase Vault固有の操作点を段階的に案内し、設定からツアーを再実行できるようにする。
- 理由: 前提機能と後続機能を混ぜず独立して受け入れるため。

## `SPECVAULT-30-DEC-02`: 現行制約を状態へ反映する

- Status: Accepted
- 判断: StatusをReviewとし、ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
- 理由: 未実装または部分実装を完成済みと誤認させない。
