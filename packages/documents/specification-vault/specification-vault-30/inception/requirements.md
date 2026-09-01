# 要件: TestCaseオンボーディング

```mermaid
flowchart LR
  A[要件: TestCaseオンボーディング] --> B[オンボーディングツアーを開始する]
  B --> C[プロジェクト・検索・一覧・新規作成・再実行方法を理解する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseオンボーディングの入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Requirement ID        | 要件                                                                 | 実装根拠                                  |
| --------------------- | -------------------------------------------------------------------- | ----------------------------------------- |
| `SPECVAULT-30-REQ-01` | 導入、プロジェクト、検索、一覧、新規作成、設定の順にツアーを定義する | `testcase-vault/onboarding.ts`            |
| `SPECVAULT-30-REQ-02` | 各操作点を`data-tour`属性でツアーステップへ接続する                  | `TestCaseList.tsx`                        |
| `SPECVAULT-30-REQ-03` | 版付きstorage keyで完了状態を区別し、設定から再実行できる            | `TESTCASE_TOUR_KEY`, `OnboardingSettings` |

## 制約

- ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
- READMEの依存順を越えて後続責務を取り込まない。
