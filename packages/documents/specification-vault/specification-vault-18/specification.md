# Specificationオンボーディング

- Document ID: `SPECIFICATION-VAULT-18`
- Feature ID: `SPECVAULT-18`
- Status: Review

更新日: 2026-09-01

## 目的

SpecificationオンボーディングをREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-18-REQ-01` 概要・プロジェクト・検索・一覧・設定を順に案内する。
2. `SPECVAULT-18-REQ-02` data-tour属性で案内対象を特定する。
3. `SPECVAULT-18-REQ-03` 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する。

## 依存

- `SPECIFICATION-VAULT-7`
- `SPECIFICATION-VAULT-8`
- `SPECIFICATION-VAULT-17`

## 実装根拠

- `apps/specification-vault/src/onboarding.ts`
- `apps/specification-vault/src/App.tsx`
- `apps/specification-vault/src/features/specification/SpecificationList.tsx`

## 制約・リスク

data-tour対象の変更や非表示で案内先を失う可能性がある。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
