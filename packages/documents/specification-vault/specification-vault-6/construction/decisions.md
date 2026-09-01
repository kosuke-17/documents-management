# Decisions: プロジェクト別仕様書一覧

## 判断

1. `SPECVAULT-06-DEC-01` 一覧は選択projectの文書だけを表示する。
2. `SPECVAULT-06-DEC-02` 選択の正をdocumentIdとURLに置く。
3. `SPECVAULT-06-DEC-03` 保存済み未知projectはfallbackする。

## 判断の関係

```mermaid
flowchart TD
  Goal["プロジェクト別仕様書一覧"]
  Goal --> D1["DEC-01<br/>一覧は選択projectの文書だけを表示する"]
  Goal --> D2["DEC-02<br/>選択の正をdocumentIdとURLに置く"]
  Goal --> D3["DEC-03<br/>保存済み未知projectはfallbackする"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- projectの表示名とiconはloaderの簡易導出であり、明示メタデータを保持しない。
