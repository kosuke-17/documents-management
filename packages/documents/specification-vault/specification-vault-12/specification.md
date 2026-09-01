# ユースケースフロー閲覧

- Document ID: `SPECIFICATION-VAULT-12`
- Feature ID: `SPECVAULT-12`
- Status: Review

更新日: 2026-09-01

## 目的

ユースケースフロー閲覧をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-12-REQ-01` 仕様書のユースケースをタブ表示し選択を切り替える。
2. `SPECVAULT-12-REQ-02` 5種のノードとラベル付きエッジをSVG表示する。
3. `SPECVAULT-12-REQ-03` 選択ノードの接続エッジを強調しユースケース無しでは空状態を表示する。

## 依存

- `SPECIFICATION-VAULT-5`
- `SPECIFICATION-VAULT-9`

## 実装根拠

- `apps/specification-vault/src/features/flow/FlowView.tsx`
- `apps/specification-vault/src/features/flow/FlowCanvas.tsx`

## 制約・リスク

大規模フローはスクロールを要する。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
