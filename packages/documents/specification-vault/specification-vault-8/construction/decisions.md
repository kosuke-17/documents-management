# Decisions: タグ絞り込みファーストビュー

## 判断

1. `SPECVAULT-08-DEC-01` タグ候補は選択project内から導出する。
2. `SPECVAULT-08-DEC-02` 単一activeTagを採用する。
3. `SPECVAULT-08-DEC-03` 検索とタグをAND条件にする。

## 判断の関係

```mermaid
flowchart TD
  Goal["タグ絞り込みファーストビュー"]
  Goal --> D1["DEC-01<br/>タグ候補は選択project内から導出する"]
  Goal --> D2["DEC-02<br/>単一activeTagを採用する"]
  Goal --> D3["DEC-03<br/>検索とタグをAND条件にする"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- タグがtestcase.mdの特定行から抽出されるため、記法差で候補が欠落しうる。
