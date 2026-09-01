# Design: バンドルからSpecification・Project索引生成

## 責務

読み込んだバンドルを画面用のSpecificationとProject索引へ正規化し、安定して検索・選択できるようにする。

## 現行実装の根拠

- `apps/specification-vault/src/loader.ts`
- `apps/specification-vault/src/documents.ts`

## データと制御の流れ

```mermaid
flowchart LR
  A["FeatureDocument"] --> B["メタデータ抽出"]
  B --> C["Specification・Project"]
  C --> D["索引公開"]
```

この図は「FeatureDocument」を入力として「索引公開」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: FeatureDocument
- 主要処理: メタデータ抽出、Specification・Project
- 出力: 索引公開
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
