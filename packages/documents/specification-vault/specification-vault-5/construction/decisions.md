# Decisions: バンドルからSpecification・Project索引生成

## 判断

1. `SPECVAULT-05-DEC-01` 本文メタデータをloader境界で正規化する。
2. `SPECVAULT-05-DEC-02` 未知statusはdraftへ倒す。
3. `SPECVAULT-05-DEC-03` 公開前にID一意性をassertする。

## 判断の関係

```mermaid
flowchart TD
  Goal["バンドルからSpecification・Project索引生成"]
  Goal --> D1["DEC-01<br/>本文メタデータをloader境界で正規化する"]
  Goal --> D2["DEC-02<br/>未知statusはdraftへ倒す"]
  Goal --> D3["DEC-03<br/>公開前にID一意性をassertする"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 正規表現で抽出できない記法はfallbackとなり、意図したメタデータが失われる。
