# 設計: TestCaseオンボーディング

```mermaid
flowchart LR
  A[設計: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## コンポーネント責務

- `SPECVAULT-30-DES-01` (`SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03`): `apps/specification-vault/src/testcase-vault/onboarding.ts` が入口と状態を担う。
- `SPECVAULT-30-DES-02` (`SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03`): `apps/specification-vault/src/testcase-vault/App.tsx` が表示・変換・検証の一部を担う。
- `SPECVAULT-30-DES-03` (`SPECVAULT-30-REQ-01` `SPECVAULT-30-REQ-02` `SPECVAULT-30-REQ-03`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示・変換・検証の一部を担う。

## 制御フロー

1. オンボーディングツアーを開始する。
2. 入力と現在状態を評価する。
3. プロジェクト・検索・一覧・新規作成・再実行方法を理解する。
4. 現行境界を明示する。

## 失敗境界

ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
