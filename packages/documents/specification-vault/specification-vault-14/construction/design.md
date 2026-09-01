# 設計: フローノード詳細閲覧

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/features/flow/FlowCanvas.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/features/flow/NodePanel.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[小画面では詳細パネルが非表示となる]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-14-DES-01`: `apps/specification-vault/src/features/flow/FlowCanvas.tsx`が主要制御を担う。
- `SPECVAULT-14-DES-02`: `apps/specification-vault/src/features/flow/NodePanel.tsx`が表示・補助を担う。

## 制御フロー

1. ノードクリックで選択し再クリックまたはキャンバスクリックで解除する。
2. 種類・ラベル・説明を詳細パネルに表示する。
3. screen URLはノード固有値を優先し仕様書URLへフォールバックする。
4. 詳細パネルはmd以上で表示する。

## 失敗条件

小画面では詳細パネルが非表示となる。
