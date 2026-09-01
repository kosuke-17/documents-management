# フロー接続のセッション編集

- Document ID: `SPECIFICATION-VAULT-16`
- Feature ID: `SPECVAULT-16`
- Status: Review

更新日: 2026-09-01

## 目的

フロー接続のセッション編集をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-16-REQ-01` 接続元と異なる接続先を選びエッジ追加する。
2. `SPECVAULT-16-REQ-02` 自己接続を追加しない。
3. `SPECVAULT-16-REQ-03` 編集モードでエッジを削除する。
4. `SPECVAULT-16-REQ-04` 変更は現在のReactセッションだけへ反映し永続化しない。

## 依存

- `SPECIFICATION-VAULT-15`

## 実装根拠

- `apps/specification-vault/src/features/flow/FlowCanvas.tsx`
- `apps/specification-vault/src/features/flow/FlowView.tsx`
- `apps/specification-vault/src/App.tsx`

## 制約・リスク

エッジラベル編集と永続化がない。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
