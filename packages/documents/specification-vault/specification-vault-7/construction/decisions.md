# Decisions: 仕様書テキスト検索

## 判断

1. `SPECVAULT-07-DEC-01` クライアント内の小文字部分一致を採用する。
2. `SPECVAULT-07-DEC-02` 検索対象をtitle・category・tagsへ限定する。
3. `SPECVAULT-07-DEC-03` project変更で古いqueryを持ち越さない。

## 判断の関係

```mermaid
flowchart TD
  Goal["仕様書テキスト検索"]
  Goal --> D1["DEC-01<br/>クライアント内の小文字部分一致を採用する"]
  Goal --> D2["DEC-02<br/>検索対象をtitle・category・tagsへ限定する"]
  Goal --> D3["DEC-03<br/>project変更で古いqueryを持ち越さない"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 仕様本文そのものは検索対象ではなく、文書数増加時の性能計測も未実施。
