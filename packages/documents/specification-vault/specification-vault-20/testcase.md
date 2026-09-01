# テストケース正準ルーティング — テストケース

- Document ID: `SPECIFICATION-VAULT-20`
- Feature ID: `SPECVAULT-20`
- Status: Review
- 更新日: 2026-09-01
- タグ: `SpecificationVault`, `テストケース正準ルーティング`

| Test ID              | traces                | 確認内容                                                         | 期待結果                                                         | 状態   |
| -------------------- | --------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- | ------ |
| `SPECVAULT-20-TC-01` | `SPECVAULT-20-REQ-01` | 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする | 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする | 未実行 |
| `SPECVAULT-20-TC-02` | `SPECVAULT-20-REQ-02` | 一覧を/testcase/:projectKeyとする                                | 一覧を/testcase/:projectKeyとする                                | 未実行 |
| `SPECVAULT-20-TC-03` | `SPECVAULT-20-REQ-03` | by-specification/:idを逆引きし正準URLへ置換する                  | by-specification/:idを逆引きし正準URLへ置換する                  | 未実行 |
| `SPECVAULT-20-TC-04` | `SPECVAULT-20-REQ-04` | 解決不能時は未作成状態を表示する                                 | 解決不能時は未作成状態を表示する                                 | 未実行 |

## 検証方針

現行コードを根拠にし、実行結果は検証担当が実測後に更新する。残余リスクは「文書発見がDraftのため実データによる受入れが前提に依存する」。
