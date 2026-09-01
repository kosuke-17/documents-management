# Intent: バンドルからSpecification・Project索引生成

- Document ID: `SPECIFICATION-VAULT-5`
- Status: Review

## 課題

Markdownのままでは一覧表示、状態判定、project切替、ID検索に利用できない。

## 意図する成果

documentsById、Specification配列、Project索引が一貫した規則で生成される。

## 成果の流れ

```mermaid
flowchart LR
  A["現状の課題"] --> B["バンドルからSpecification・Project索引生成"]
  B --> C["独立した受け入れ確認"]
  C --> D["利用者価値"]
```

この図は現状の課題を機能境界へ変換し、独立検証を経て利用者価値へ結び付ける流れを示す。実装の存在だけでなく受け入れ確認までを成果に含める。
