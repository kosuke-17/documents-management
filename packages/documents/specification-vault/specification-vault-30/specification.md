# TestCaseオンボーディング

- Document ID: `SPECIFICATION-VAULT-30`
- Feature ID: `SPECVAULT-30`
- Status: Review

更新日: 2026-09-01

## 目的

TestCase Vault固有の操作点を段階的に案内し、設定からツアーを再実行できるようにする。

## 機能要件

1. `SPECVAULT-30-REQ-01` 導入、プロジェクト、検索、一覧、新規作成、設定の順にツアーを定義する
2. `SPECVAULT-30-REQ-02` 各操作点を`data-tour`属性でツアーステップへ接続する
3. `SPECVAULT-30-REQ-03` 版付きstorage keyで完了状態を区別し、設定から再実行できる

## 受け入れ条件

- [ ] `SPECVAULT-30-TC-01`: 初回ツアーを進める
- [ ] `SPECVAULT-30-TC-02`: 対象要素へ案内する
- [ ] `SPECVAULT-30-TC-03`: ツアーを再実行する

## 依存

- `SPECIFICATION-VAULT-22`
- `SPECIFICATION-VAULT-27`
- `SPECIFICATION-VAULT-29`

## 境界

ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。
