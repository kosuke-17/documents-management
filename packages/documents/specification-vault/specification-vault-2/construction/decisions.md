# Decisions: 文書ID・共通ドメイン契約

## 判断

1. `SPECVAULT-02-DEC-01` 文書IDは表示名ではなく正準キーとする。
2. `SPECVAULT-02-DEC-02` 解析は既知prefix長ではなく最後のハイフンで分割する。
3. `SPECVAULT-02-DEC-03` ドメイン型をアプリ内で再定義しない。

## 判断の関係

```mermaid
flowchart TD
  Goal["文書ID・共通ドメイン契約"]
  Goal --> D1["DEC-01<br/>文書IDは表示名ではなく正準キーとする"]
  Goal --> D2["DEC-02<br/>解析は既知prefix長ではなく最後のハイフンで分割する"]
  Goal --> D3["DEC-03<br/>ドメイン型をアプリ内で再定義しない"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- アプリ外でdomain検証を通さず生成された文書は、ロード時まで誤りが見えない。
