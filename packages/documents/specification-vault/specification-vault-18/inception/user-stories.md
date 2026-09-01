# ユーザーストーリー: Specificationオンボーディング

```mermaid
flowchart LR
  A[Specificationオンボーディングを開始] --> B{概要・プロジェクト・検索・一覧・設定を順に案内する}
  B -->|主要経路| C[data-tour属性で案内対象を特定する]
  B -->|代替・制約| D[data-tour対象の変更や非表示で案内先を失う可能性がある]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## `SPECVAULT-18-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-18-REQ-01` `SPECVAULT-18-REQ-02` `SPECVAULT-18-REQ-03`
- 利用者: 仕様またはテストを確認する利用者
- 価値: 概要・プロジェクト・検索・一覧・設定を順に案内する、data-tour属性で案内対象を特定する。

## `SPECVAULT-18-STORY-02`: 制約を理解する

- traces: `SPECVAULT-18-REQ-01` `SPECVAULT-18-REQ-02` `SPECVAULT-18-REQ-03`
- 利用者: 受け入れ担当者
- 価値: data-tour対象の変更や非表示で案内先を失う可能性があることを事前に判断できる。
