# Specificationモバイル一覧・詳細切替

- Document ID: `SPECIFICATION-VAULT-17`
- Feature ID: `SPECVAULT-17`
- Status: Review

更新日: 2026-09-01

## 目的

Specificationモバイル一覧・詳細切替をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-17-REQ-01` 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する。
2. `SPECVAULT-17-REQ-02` モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る。
3. `SPECVAULT-17-REQ-03` 768px以上では一覧と詳細を2ペイン表示する。

## 依存

- `SPECIFICATION-VAULT-3`
- `SPECIFICATION-VAULT-6`
- `SPECIFICATION-VAULT-9`
- `SPECIFICATION-VAULT-10`

## 実装根拠

- `apps/specification-vault/src/App.tsx`
- `apps/specification-vault/src/hooks/useIsMobile.ts`
- `apps/specification-vault/src/features/specification/SpecificationDetail.tsx`

## 制約・リスク

window.innerWidth依存でSSRを対象としない。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
