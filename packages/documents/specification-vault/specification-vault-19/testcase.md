# テストケース文書の発見・正規化 — テストケース

- Document ID: `SPECIFICATION-VAULT-19`
- Feature ID: `SPECVAULT-19`
- Status: Draft
- 更新日: 2026-09-01
- タグ: `SpecificationVault`, `テストケース文書の発見・正規化`

| Test ID              | traces                | 確認内容                                                       | 期待結果                                                   | 状態   |
| -------------------- | --------------------- | -------------------------------------------------------------- | ---------------------------------------------------------- | ------ |
| `SPECVAULT-19-TC-01` | `SPECVAULT-19-REQ-01` | `../specifications/*/project.ts`からプロジェクト定義を発見する | loaderを起動してproject modulesを確認する                  | 未実行 |
| `SPECVAULT-19-TC-02` | `SPECVAULT-19-REQ-02` | `../testcases/*/*.ts`をTestCaseへ正規化する                    | loaderを起動してtestcase modulesを確認する                 | 未実行 |
| `SPECVAULT-19-TC-03` | `SPECVAULT-19-REQ-03` | 正規化したdocumentIdの形式・欠落・重複を検証する               | 正規化したdocumentIdの形式・欠落・重複を検証する           | 未実行 |
| `SPECVAULT-19-TC-04` | `SPECVAULT-19-REQ-04` | packages/documents経路との不整合解消まで成立済みと扱わない     | packages/documents経路との不整合解消まで成立済みと扱わない | 未実行 |

## 検証方針

現行コードを根拠にし、実行結果は検証担当が実測後に更新する。残余リスクは「旧glob経路が現行packages/documents正本と不整合でデータを発見できない」。
