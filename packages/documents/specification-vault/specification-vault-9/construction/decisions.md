# Decisions: 仕様書正準ディープリンク

## 判断

1. `SPECVAULT-09-DEC-01` URLをdocumentId起点にする。
2. `SPECVAULT-09-DEC-02` project keyとsequenceを別segmentにする。
3. `SPECVAULT-09-DEC-03` content tabはsuffixなしとする。

## 判断の関係

```mermaid
flowchart TD
  Goal["仕様書正準ディープリンク"]
  Goal --> D1["DEC-01<br/>URLをdocumentId起点にする"]
  Goal --> D2["DEC-02<br/>project keyとsequenceを別segmentにする"]
  Goal --> D3["DEC-03<br/>content tabはsuffixなしとする"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- Specification側の不明文書はトップへredirectされ、要求対象を明示するnot-foundは未実装。
