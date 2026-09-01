# Intent: 文書ID・共通ドメイン契約

- Document ID: `SPECIFICATION-VAULT-2`
- Status: Review

## 課題

アプリごとのID解析と型定義は、ハイフン入りproject keyや重複IDで不整合を起こす。

## 意図する成果

全画面が@specificationvault/domainの正準契約で文書を識別できる。

## 成果の流れ

```mermaid
flowchart LR
  A["現状の課題"] --> B["文書ID・共通ドメイン契約"]
  B --> C["独立した受け入れ確認"]
  C --> D["利用者価値"]
```

この図は現状の課題を機能境界へ変換し、独立検証を経て利用者価値へ結び付ける流れを示す。実装の存在だけでなく受け入れ確認までを成果に含める。
