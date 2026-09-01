# 設計: フロー接続のセッション編集

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/features/flow/FlowCanvas.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/features/flow/FlowView.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[エッジラベル編集と永続化がない]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-16-DES-01`: `apps/specification-vault/src/features/flow/FlowCanvas.tsx`が主要制御を担う。
- `SPECVAULT-16-DES-02`: `apps/specification-vault/src/features/flow/FlowView.tsx`が表示・補助を担う。
- `SPECVAULT-16-DES-03`: `apps/specification-vault/src/App.tsx`が表示・補助を担う。

## 制御フロー

1. 接続元と異なる接続先を選びエッジ追加する。
2. 自己接続を追加しない。
3. 編集モードでエッジを削除する。
4. 変更は現在のReactセッションだけへ反映し永続化しない。

## 失敗条件

エッジラベル編集と永続化がない。
