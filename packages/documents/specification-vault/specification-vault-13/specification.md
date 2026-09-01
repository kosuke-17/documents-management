# フロー表示方向切替

- Document ID: `SPECIFICATION-VAULT-13`
- Feature ID: `SPECVAULT-13`
- Status: Review

更新日: 2026-09-01

## 目的

フロー表示方向切替をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-13-REQ-01` horizontalとverticalを切り替える。
2. `SPECVAULT-13-REQ-02` 選択方向をspecification-vault:flow-orientationへ保存し復元する。
3. `SPECVAULT-13-REQ-03` 方向に応じ座標・寸法・エッジ方向を再計算する。

## 依存

- `SPECIFICATION-VAULT-12`

## 実装根拠

- `apps/specification-vault/src/features/flow/FlowView.tsx`
- `apps/specification-vault/src/features/flow/FlowCanvas.tsx`
- `apps/specification-vault/src/hooks/usePersistedState.ts`

## 制約・リスク

保存値はブラウザローカルで端末間同期されない。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
