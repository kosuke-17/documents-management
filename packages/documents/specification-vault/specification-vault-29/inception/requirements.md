# 要件: TestCaseモバイル一覧・詳細切替

```mermaid
flowchart LR
  A[要件: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Requirement ID        | 要件                                                            | 実装根拠                                  |
| --------------------- | --------------------------------------------------------------- | ----------------------------------------- |
| `SPECVAULT-29-REQ-01` | viewport幅768px未満をモバイルとして追跡する                     | `useIsMobile.ts`                          |
| `SPECVAULT-29-REQ-02` | 未選択時は一覧、選択またはnot-found時は詳細ペインだけを表示する | `App.tsx`の`mobileScreen`                 |
| `SPECVAULT-29-REQ-03` | 詳細の戻るボタンでプロジェクト一覧URLへ戻る                     | `App.tsx`の`onBack`, `TestCaseDetail.tsx` |
| `SPECVAULT-29-REQ-04` | モバイル時の一覧幅とURL表示をタップ・折返し向けに調整する       | `TestCaseList.tsx`, `ScreenInfo.tsx`      |

## 制約

- 判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
- READMEの依存順を越えて後続責務を取り込まない。
