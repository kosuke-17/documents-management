# Intent: TestCaseオンボーディング

- Case ID: `SPECVAULT-30`
- Status: Review

```mermaid
flowchart LR
  A[意図: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## 解きたい課題

TestCase Vault固有の操作点を段階的に案内し、設定からツアーを再実行できるようにする。

## 成功条件

- `SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03`がstory、unit、design、testへ追跡できる。
- プロジェクト・検索・一覧・新規作成・再実行方法を理解する。
- ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。

## 非スコープ

依存機能の再実装と、現行境界を越える追加実装。
