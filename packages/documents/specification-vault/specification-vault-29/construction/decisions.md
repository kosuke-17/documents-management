# 判断記録: TestCaseモバイル一覧・詳細切替

```mermaid
flowchart LR
  A[判断: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-29-DEC-01`: READMEの機能境界を採用する

- Status: Accepted
- 判断: 768px未満では一覧と詳細を同時表示せず、URL選択と戻る操作で単一ペインを切り替える。
- 理由: 前提機能と後続機能を混ぜず独立して受け入れるため。

## `SPECVAULT-29-DEC-02`: 現行制約を状態へ反映する

- Status: Accepted
- 判断: StatusをReviewとし、判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
- 理由: 未実装または部分実装を完成済みと誤認させない。
