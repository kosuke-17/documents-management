# フローノードのセッション編集

- Document ID: `SPECIFICATION-VAULT-15`
- Feature ID: `SPECVAULT-15`
- Status: Review

更新日: 2026-09-01

## 目的

フローノードのセッション編集をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-15-REQ-01` 編集モードで種類とラベルを指定してノード追加する。
2. `SPECVAULT-15-REQ-02` ラベル・説明・screen URL・画像URLを更新する。
3. `SPECVAULT-15-REQ-03` ノード削除時に関連エッジも除去する。
4. `SPECVAULT-15-REQ-04` 変更は現在のReactセッションだけへ反映し永続化しない。

## 依存

- `SPECIFICATION-VAULT-14`

## 実装根拠

- `apps/specification-vault/src/features/flow/FlowView.tsx`
- `apps/specification-vault/src/features/flow/NodePanel.tsx`
- `apps/specification-vault/src/App.tsx`

## 制約・リスク

保存UIに見えても再読込で編集が失われる。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
