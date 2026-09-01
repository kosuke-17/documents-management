# Design: タグ絞り込みファーストビュー

## 責務

未選択時のファーストビューからタグを選び、検索と組み合わせて対象仕様を絞り込む。

## 現行実装の根拠

- `apps/specification-vault/src/App.tsx`
- `apps/specification-vault/src/features/specification/FirstView.tsx`

## データと制御の流れ

```mermaid
flowchart LR
  A["Project概要"] --> B["タグ選択"]
  B --> C["検索とのAND"]
  C --> D["件数表示"]
```

この図は「Project概要」を入力として「件数表示」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: Project概要
- 主要処理: タグ選択、検索とのAND
- 出力: 件数表示
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
