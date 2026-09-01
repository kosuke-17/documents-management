# 設計: ユースケースフロー閲覧

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/features/flow/FlowView.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/features/flow/FlowCanvas.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[大規模フローはスクロールを要する]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-12-DES-01`: `apps/specification-vault/src/features/flow/FlowView.tsx`が主要制御を担う。
- `SPECVAULT-12-DES-02`: `apps/specification-vault/src/features/flow/FlowCanvas.tsx`が表示・補助を担う。

## 制御フロー

1. 仕様書のユースケースをタブ表示し選択を切り替える。
2. 5種のノードとラベル付きエッジをSVG表示する。
3. 選択ノードの接続エッジを強調しユースケース無しでは空状態を表示する。

## 失敗条件

大規模フローはスクロールを要する。
