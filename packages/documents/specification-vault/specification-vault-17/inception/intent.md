# Intent: Specificationモバイル一覧・詳細切替

- Document ID: `SPECIFICATION-VAULT-17`
- Feature ID: `SPECVAULT-17`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart LR
  A[Specificationモバイル一覧・詳細切替を開始] --> B{768px未満では未選択時に一覧だけ選択時に詳細だけを表示する}
  B -->|主要経路| C[モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る]
  B -->|代替・制約| D[window.innerWidth依存でSSRを対象としない]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 解きたい課題

Specificationモバイル一覧・詳細切替を前後機能から分離し、利用価値と失敗条件を明確にする。

## 期待する価値

- 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する。
- モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る。

## リスク

window.innerWidth依存でSSRを対象としない。
