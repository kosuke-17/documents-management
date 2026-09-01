# 設計: Specificationオンボーディング

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/onboarding.ts]
  CONTROL --> VIEW[apps/specification-vault/src/App.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[data-tour対象の変更や非表示で案内先を失う可能性がある]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-18-DES-01`: `apps/specification-vault/src/onboarding.ts`が主要制御を担う。
- `SPECVAULT-18-DES-02`: `apps/specification-vault/src/App.tsx`が表示・補助を担う。
- `SPECVAULT-18-DES-03`: `apps/specification-vault/src/features/specification/SpecificationList.tsx`が表示・補助を担う。

## 制御フロー

1. 概要・プロジェクト・検索・一覧・設定を順に案内する。
2. data-tour属性で案内対象を特定する。
3. 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する。

## 失敗条件

data-tour対象の変更や非表示で案内先を失う可能性がある。
