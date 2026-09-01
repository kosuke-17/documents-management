# 要件: Specificationオンボーディング

- Document ID: `SPECIFICATION-VAULT-18`
- Feature ID: `SPECVAULT-18`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart TD
  R1[REQ-01 概要・プロジェクト・検索・一覧・設定を順に案内する]
  R2[REQ-02 data-tour属性で案内対象を特定する]
  R3[REQ-03 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する]
  R1 --> R2
  R1 --> R3
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

| Requirement ID        | 要件                                                              | 優先度 | Test    |
| --------------------- | ----------------------------------------------------------------- | ------ | ------- |
| `SPECVAULT-18-REQ-01` | 概要・プロジェクト・検索・一覧・設定を順に案内する                | 必須   | `TC-01` |
| `SPECVAULT-18-REQ-02` | data-tour属性で案内対象を特定する                                 | 必須   | `TC-02` |
| `SPECVAULT-18-REQ-03` | 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する | 必須   | `TC-03` |

## 制約

data-tour対象の変更や非表示で案内先を失う可能性がある。
