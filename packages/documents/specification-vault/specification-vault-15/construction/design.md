# 設計: フローノードのセッション編集

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/features/flow/FlowView.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/features/flow/NodePanel.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[保存UIに見えても再読込で編集が失われる]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-15-DES-01`: `apps/specification-vault/src/features/flow/FlowView.tsx`が主要制御を担う。
- `SPECVAULT-15-DES-02`: `apps/specification-vault/src/features/flow/NodePanel.tsx`が表示・補助を担う。
- `SPECVAULT-15-DES-03`: `apps/specification-vault/src/App.tsx`が表示・補助を担う。

## 制御フロー

1. 編集モードで種類とラベルを指定してノード追加する。
2. ラベル・説明・screen URL・画像URLを更新する。
3. ノード削除時に関連エッジも除去する。
4. 変更は現在のReactセッションだけへ反映し永続化しない。

## 失敗条件

保存UIに見えても再読込で編集が失われる。
