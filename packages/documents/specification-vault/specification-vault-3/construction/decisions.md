# Decisions: 共有デザインシステム接続

## 判断

1. `SPECVAULT-03-DEC-01` token実値の正をpackages/design-systemに置く。
2. `SPECVAULT-03-DEC-02` 状態色はsemantic tokenとして固定する。
3. `SPECVAULT-03-DEC-03` アプリはtoken keyだけを参照する。

## 判断の関係

```mermaid
flowchart TD
  Goal["共有デザインシステム接続"]
  Goal --> D1["DEC-01<br/>token実値の正をpackages/design-systemに置く"]
  Goal --> D2["DEC-02<br/>状態色はsemantic tokenとして固定する"]
  Goal --> D3["DEC-03<br/>アプリはtoken keyだけを参照する"]
  D1 --> Contract["受け入れ契約"]
  D2 --> Contract["受け入れ契約"]
  D3 --> Contract["受け入れ契約"]
```

この図は機能目的から採用判断へ分岐し、すべての判断が同じ受け入れ契約へ合流することを示す。判断変更時は対応RequirementとTest Caseへの影響を確認する。

## 保留事項

- 一部のglass inline styleにraw colorが残り、SSoTへの完全移行は未確認。
