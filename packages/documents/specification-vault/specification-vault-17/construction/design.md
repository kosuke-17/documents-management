# 設計: Specificationモバイル一覧・詳細切替

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/App.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/hooks/useIsMobile.ts]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[window.innerWidth依存でSSRを対象としない]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-17-DES-01`: `apps/specification-vault/src/App.tsx`が主要制御を担う。
- `SPECVAULT-17-DES-02`: `apps/specification-vault/src/hooks/useIsMobile.ts`が表示・補助を担う。
- `SPECVAULT-17-DES-03`: `apps/specification-vault/src/features/specification/SpecificationDetail.tsx`が表示・補助を担う。

## 制御フロー

1. 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する。
2. モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る。
3. 768px以上では一覧と詳細を2ペイン表示する。

## 失敗条件

window.innerWidth依存でSSRを対象としない。
