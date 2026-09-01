# Design: 仕様書テキスト検索

## 責務

タイトル・カテゴリ・タグから仕様書を即時に絞り込み、実装着手前の探索時間を短縮する。

## 現行実装の根拠

- `apps/specification-vault/src/App.tsx`
- `apps/specification-vault/src/features/specification/SpecificationList.tsx`
- `apps/specification-vault/src/features/specification/FirstView.tsx`

## データと制御の流れ

```mermaid
flowchart LR
  A["検索入力"] --> B["query正規化"]
  B --> C["属性照合"]
  C --> D["候補一覧"]
```

この図は「検索入力」を入力として「候補一覧」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: 検索入力
- 主要処理: query正規化、属性照合
- 出力: 候補一覧
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
