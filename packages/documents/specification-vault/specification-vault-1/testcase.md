# 統合Webアプリ基盤 — テストケース

- Document ID: `SPECIFICATION-VAULT-1`
- Feature ID: `SPECVAULT-01`
- Status: Review
- 更新日: 2026-09-01
- タグ: `Webアプリ`, `React`, `BrowserRouter`, `ルーティング`, `Vite+`

| Test ID              | traces                | 確認内容                                | 手順                                                                                        | 期待結果                                                                                            | 状態           |
| -------------------- | --------------------- | --------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | -------------- |
| `SPECVAULT-01-TC-01` | `SPECVAULT-01-REQ-01` | React mountとルーター境界               | `main.tsx`を確認し、root要素を持つページでアプリを起動する                                  | rootへmountされ、`BrowserRouter`内で`AppRouter`が描画される                                         | コード確認済み |
| `SPECVAULT-01-TC-02` | `SPECVAULT-01-REQ-02` | TestCase側への振り分け                  | `/testcase`、`/testcase/SAMPLE`、`/testcase/SAMPLE/15`、`/testcase/SAMPLE/15/history`を開く | すべて`TestCaseApp`が選択される                                                                     | 未実行         |
| `SPECVAULT-01-TC-03` | `SPECVAULT-01-REQ-03` | Specification側への振り分け             | `/`、`/specification/SAMPLE/1`、`/specification/SAMPLE/1/flow`を開く                        | すべて`SpecificationApp`が選択される                                                                | 未実行         |
| `SPECVAULT-01-TC-04` | `SPECVAULT-01-REQ-04` | 単一workspaceの起動・ビルド・プレビュー | workspaceで`dev`、`build`、`preview`の定義を確認し、各コマンドを実行する                    | 同一アプリを扱い、dev/previewは`127.0.0.1:5173`をstrict portで使用し、buildは型チェック後に完了する | 未実行         |

## 検証方針

- `main.tsx`、`AppRouter.tsx`、`package.json`、`vite.config.ts`を実装根拠とする。
- `TC-02`と`TC-03`はpathname境界の前方一致を含むため、ブラウザまたはルーター単体テストで確認する。
- 各アプリ内部の表示内容は、本機能の成功条件に含めない。
