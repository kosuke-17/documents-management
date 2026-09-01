# 設計: フロー表示方向切替

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/features/flow/FlowView.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/features/flow/FlowCanvas.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[保存値はブラウザローカルで端末間同期されない]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-13-DES-01`: `apps/specification-vault/src/features/flow/FlowView.tsx`が主要制御を担う。
- `SPECVAULT-13-DES-02`: `apps/specification-vault/src/features/flow/FlowCanvas.tsx`が表示・補助を担う。
- `SPECVAULT-13-DES-03`: `apps/specification-vault/src/hooks/usePersistedState.ts`が表示・補助を担う。

## 制御フロー

1. horizontalとverticalを切り替える。
2. 選択方向をspecification-vault:flow-orientationへ保存し復元する。
3. 方向に応じ座標・寸法・エッジ方向を再計算する。

## 失敗条件

保存値はブラウザローカルで端末間同期されない。
