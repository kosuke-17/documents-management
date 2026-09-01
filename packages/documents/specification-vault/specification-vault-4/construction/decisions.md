# Decisions: packages/documents文書バンドル読込

## 判断

1. `SPECVAULT-04-DEC-01` 物理配置をproduct/featureの二階層とする。
2. `SPECVAULT-04-DEC-02` 主文書を名前で分類する。
3. `SPECVAULT-04-DEC-03` 欠落を黙って補完せずbundle errorsへ残す。

## 判断の関係

```mermaid
flowchart TD
  Goal["packages/documents文書バンドル読込"]
  Goal --> D1["DEC-01<br/>物理配置をproduct/featureの二階層とする"]
  Goal --> D2["DEC-02<br/>主文書を名前で分類する"]
  Goal --> D3["DEC-03<br/>欠落を黙って補完せずbundle errorsへ残す"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 現行globはfeature直下だけを対象とし、nested成果物やJSONは発見しない。
