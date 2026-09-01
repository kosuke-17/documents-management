# Decisions: Markdown仕様本文閲覧

## 判断

1. `SPECVAULT-10-DEC-01` 依存の小さい自前rendererを使う。
2. `SPECVAULT-10-DEC-02` H2をaccordion境界にする。
3. `SPECVAULT-10-DEC-03` Gherkinは通常code blockと別表示にする。

## 判断の関係

```mermaid
flowchart TD
  Goal["Markdown仕様本文閲覧"]
  Goal --> D1["DEC-01<br/>依存の小さい自前rendererを使う"]
  Goal --> D2["DEC-02<br/>H2をaccordion境界にする"]
  Goal --> D3["DEC-03<br/>Gherkinは通常code blockと別表示にする"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 軽量parserのため複雑なnested MarkdownやMermaid描画には対応しない。
