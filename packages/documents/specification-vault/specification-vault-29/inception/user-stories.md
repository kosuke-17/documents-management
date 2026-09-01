# ユーザーストーリー: TestCaseモバイル一覧・詳細切替

```mermaid
flowchart LR
  A[ストーリー: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## `SPECVAULT-29-STORY-01`: 主要操作

- traces: `SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03`
- 利用者: モバイル幅でテストケースを確認する利用者
- 価値: 一覧からケースを選択して詳細を開くことで、狭い画面で一覧と詳細を往復する。

## `SPECVAULT-29-STORY-02`: 境界を理解する

- traces: `SPECVAULT-29-REQ-04`
- 利用者: 実装・検証担当者
- 価値: 判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
