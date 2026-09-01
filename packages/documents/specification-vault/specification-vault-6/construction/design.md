# Design: プロジェクト別仕様書一覧

## 責務

選択中ProjectのSpecificationだけを一覧表示し、目的の仕様書を選択できるようにする。

## 現行実装の根拠

- `apps/specification-vault/src/App.tsx`
- `apps/specification-vault/src/features/specification/SpecificationList.tsx`
- `apps/specification-vault/src/hooks/usePersistedState.ts`

## データと制御の流れ

```mermaid
flowchart LR
  A["Project選択"] --> B["project絞込"]
  B --> C["仕様書一覧"]
  C --> D["仕様書選択"]
```

この図は「Project選択」を入力として「仕様書選択」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: Project選択
- 主要処理: project絞込、仕様書一覧
- 出力: 仕様書選択
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
