# フローノード詳細閲覧

- Document ID: `SPECIFICATION-VAULT-14`
- Feature ID: `SPECVAULT-14`
- Status: Review

更新日: 2026-09-01

## 目的

フローノード詳細閲覧をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-14-REQ-01` ノードクリックで選択し再クリックまたはキャンバスクリックで解除する。
2. `SPECVAULT-14-REQ-02` 種類・ラベル・説明を詳細パネルに表示する。
3. `SPECVAULT-14-REQ-03` screen URLはノード固有値を優先し仕様書URLへフォールバックする。
4. `SPECVAULT-14-REQ-04` 詳細パネルはmd以上で表示する。

## 依存

- `SPECIFICATION-VAULT-12`

## 実装根拠

- `apps/specification-vault/src/features/flow/FlowCanvas.tsx`
- `apps/specification-vault/src/features/flow/NodePanel.tsx`

## 制約・リスク

小画面では詳細パネルが非表示となる。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
