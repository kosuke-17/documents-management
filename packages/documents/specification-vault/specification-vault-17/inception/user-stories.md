# ユーザーストーリー: Specificationモバイル一覧・詳細切替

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

## `SPECVAULT-17-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-17-REQ-01` `SPECVAULT-17-REQ-02` `SPECVAULT-17-REQ-03`
- 利用者: 仕様またはテストを確認する利用者
- 価値: 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する、モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る。

## `SPECVAULT-17-STORY-02`: 制約を理解する

- traces: `SPECVAULT-17-REQ-01` `SPECVAULT-17-REQ-02` `SPECVAULT-17-REQ-03`
- 利用者: 受け入れ担当者
- 価値: window.innerWidth依存でSSRを対象としないことを事前に判断できる。
