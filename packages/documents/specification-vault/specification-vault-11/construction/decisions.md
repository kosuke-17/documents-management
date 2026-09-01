# Decisions: 関連ドキュメントタブ閲覧

## 判断

1. `SPECVAULT-11-DEC-01` 関連成果物をfeature bundleへ結合する。
2. `SPECVAULT-11-DEC-02` 欠落時は明示的empty stateを出す。
3. `SPECVAULT-11-DEC-03` nested文書とJSONはpath順ではなく定義順で扱う。

## 判断の関係

```mermaid
flowchart TD
  Goal["関連ドキュメントタブ閲覧"]
  Goal --> D1["DEC-01<br/>関連成果物をfeature bundleへ結合する"]
  Goal --> D2["DEC-02<br/>欠落時は明示的empty stateを出す"]
  Goal --> D3["DEC-03<br/>nested文書とJSONはpath順ではなく定義順で扱う"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 現行globはnested MarkdownとJSONを読まず、AI-DLC表示もaidlc[0]だけのためREQ-03・04は未達。
