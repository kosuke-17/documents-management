# シナリオ単位の手動確認

- Document ID: `SPECIFICATION-VAULT-25`
- Feature ID: `SPECVAULT-25`
- Status: Review

更新日: 2026-09-01

## 目的

利用者がGherkinシナリオを読み、個別またはFeature一括で手動確認済みに切り替える。

## 機能要件

1. `SPECVAULT-25-REQ-01` 個別シナリオの全ステップを`pending`と`pass`の間で切り替える
2. `SPECVAULT-25-REQ-02` Feature内のチェック可能な全シナリオを一括で切り替える
3. `SPECVAULT-25-REQ-03` 一部確認時はFeatureチェックをpartial表示する
4. `SPECVAULT-25-REQ-04` 未保存編集中またはステップなしの対象は確認操作を無効にする

## 受け入れ条件

- [ ] `SPECVAULT-25-TC-01`: 個別シナリオを確認する
- [ ] `SPECVAULT-25-TC-02`: Featureを一括確認する
- [ ] `SPECVAULT-25-TC-03`: 一部確認を表示する
- [ ] `SPECVAULT-25-TC-04`: 未保存中の確認を防ぐ

## 依存

- `SPECIFICATION-VAULT-23`

## 境界

これは自動テスト実行ではない。利用者のクリックにより全ステップを手動でpass扱いにする確認機能である。
