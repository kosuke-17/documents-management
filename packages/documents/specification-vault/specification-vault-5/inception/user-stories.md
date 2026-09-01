# User Stories: バンドルからSpecification・Project索引生成

## ストーリー

1. 利用者として、メタデータ抽出を利用したい。なぜなら、仕様本文とtestcase本文からtitle、category、tags、status、updatedAtを抽出できるから。
2. 利用者として、Specification正規化を利用したい。なぜなら、欠落メタデータへ安全なfallbackを適用し、UsecaseをSpecificationへ結合できるから。
3. 利用者として、Project・ID索引を利用したい。なぜなら、productからProject索引を作り、文書ID一意性を検証して更新日降順に並べるから。

## 利用者の流れ

```mermaid
flowchart LR
  A["FeatureDocument"] --> B["メタデータ抽出"]
  B --> C["Specification・Project"]
  C --> D["索引公開"]
```

この図は「FeatureDocument」を入力として「索引公開」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
