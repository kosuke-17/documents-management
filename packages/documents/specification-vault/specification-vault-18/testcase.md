# Specificationオンボーディング — テストケース

- Document ID: `SPECIFICATION-VAULT-18`
- Feature ID: `SPECVAULT-18`
- Status: Review
- 更新日: 2026-09-01
- タグ: `SpecificationVault`, `Specificationオンボーディング`

| Test ID              | traces                | 確認内容                                                          | 期待結果                                                          | 状態   |
| -------------------- | --------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ------ |
| `SPECVAULT-18-TC-01` | `SPECVAULT-18-REQ-01` | 概要・プロジェクト・検索・一覧・設定を順に案内する                | 概要・プロジェクト・検索・一覧・設定を順に案内する                | 未実行 |
| `SPECVAULT-18-TC-02` | `SPECVAULT-18-REQ-02` | data-tour属性で案内対象を特定する                                 | data-tour属性で案内対象を特定する                                 | 未実行 |
| `SPECVAULT-18-TC-03` | `SPECVAULT-18-REQ-03` | 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する | 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する | 未実行 |

## 検証方針

現行コードを根拠にし、実行結果は検証担当が実測後に更新する。残余リスクは「data-tour対象の変更や非表示で案内先を失う可能性がある」。
