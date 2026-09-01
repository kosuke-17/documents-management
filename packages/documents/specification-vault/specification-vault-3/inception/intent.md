# Intent: 共有デザインシステム接続

- Document ID: `SPECIFICATION-VAULT-3`
- Status: Review

## 課題

画面ごとの色・角丸・状態色は視覚差分と保守コストを増やす。

## 意図する成果

両画面が共有token、CSS変数、Tailwind preset、semantic colorを参照する。

## 成果の流れ

```mermaid
flowchart LR
  A["現状の課題"] --> B["共有デザインシステム接続"]
  B --> C["独立した受け入れ確認"]
  C --> D["利用者価値"]
```

この図は現状の課題を機能境界へ変換し、独立検証を経て利用者価値へ結び付ける流れを示す。実装の存在だけでなく受け入れ確認までを成果に含める。
