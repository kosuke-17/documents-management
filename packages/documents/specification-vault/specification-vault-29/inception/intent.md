# Intent: TestCaseモバイル一覧・詳細切替

- Case ID: `SPECVAULT-29`
- Status: Review

```mermaid
flowchart LR
  A[意図: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## 解きたい課題

768px未満では一覧と詳細を同時表示せず、URL選択と戻る操作で単一ペインを切り替える。

## 成功条件

- `SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04`がstory、unit、design、testへ追跡できる。
- 狭い画面で一覧と詳細を往復する。
- 判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。

## 非スコープ

依存機能の再実装と、現行境界を越える追加実装。
