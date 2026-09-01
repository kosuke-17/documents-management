# Intent: Specificationオンボーディング

- Document ID: `SPECIFICATION-VAULT-18`
- Feature ID: `SPECVAULT-18`
- Status: Review
- 更新日: 2026-09-01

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

## 解きたい課題

Specificationオンボーディングを前後機能から分離し、利用価値と失敗条件を明確にする。

## 期待する価値

- 概要・プロジェクト・検索・一覧・設定を順に案内する。
- data-tour属性で案内対象を特定する。

## リスク

data-tour対象の変更や非表示で案内先を失う可能性がある。
