# 判断記録: フローノードのセッション編集

```mermaid
flowchart TD
  D1[境界をREADMEに合わせる] --> D2[現行コードを根拠にする]
  D2 --> D3[制約を明示する]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## `SPECVAULT-15-DEC-01`: 機能境界

- Status: Accepted
- 判断: フローノードのセッション編集だけを対象とする。
- 理由: 依存順で独立受入れするため。

## `SPECVAULT-15-DEC-02`: 実装根拠

- Status: Accepted
- 判断: `apps/specification-vault/src/features/flow/FlowView.tsx`、`apps/specification-vault/src/features/flow/NodePanel.tsx`、`apps/specification-vault/src/App.tsx`を事実の基準とする。

## `SPECVAULT-15-DEC-03`: 制約

- Status: Accepted
- 判断: 保存UIに見えても再読込で編集が失われる。
