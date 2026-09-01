# テスト計画: 統合Webアプリ基盤

```mermaid
flowchart TD
  TC1[TC-01 root mount] --> STATIC[型チェックとビルド]
  TC2[TC-02 testcase routing] --> UI[route UIテスト 未整備]
  TC3[TC-03 specification routing] --> UI
  TC4[TC-04 scriptsとbuild] --> STATIC
  STATIC --> RECORD[実測結果を記録]
  UI --> RECORD
```

この図は、bootstrapとscriptsは型チェック・ビルドで機械確認し、2つのroute dispatchは専用UIテストが存在しないため未実行として区別する検証経路を示す。

## テスト対応

| Test ID              | traces                | 種別       | 実行方法                                           | 期待結果                                                              | 状態     |
| -------------------- | --------------------- | ---------- | -------------------------------------------------- | --------------------------------------------------------------------- | -------- |
| `SPECVAULT-01-TC-01` | `SPECVAULT-01-REQ-01` | 静的・統合 | typecheckとbuild                                   | `main.tsx`のReact mountとBrowserRouter構成が型・build上で成立する     | 成功     |
| `SPECVAULT-01-TC-02` | `SPECVAULT-01-REQ-02` | UI route   | `/testcase`と`/testcase/...`を開く                 | TestCaseAppが選択される                                               | 未実行   |
| `SPECVAULT-01-TC-03` | `SPECVAULT-01-REQ-03` | UI route   | `/`、`/specification/...`、`/testcase-other`を開く | SpecificationAppが選択される                                          | 未実行   |
| `SPECVAULT-01-TC-04` | `SPECVAULT-01-REQ-04` | 静的・統合 | package scripts確認、typecheck、build              | dev/build/previewが単一アプリを対象とし、dev/previewがport 5173を使う | 部分成功 |

## 未自動化の確認と残余リスク

- AppRouterを対象にしたUI routeテストは存在しないため、`TC-02`と`TC-03`は未実行のまま扱う。
- typecheckやbuildの成功を、pathname dispatchの受け入れ成功として代用しない。
- dev/previewの実起動とport占有時の失敗は確認していないため、`TC-04`は部分成功とする。
- `verify:ids`は成功したが対象が0件であり、`packages/documents`のID保証には使っていない。

## 横断検証結果

2026-09-01に全32機能を対象として実行した。

- `pnpm documents:check`: 成功（65機能ドキュメント）
- 対象成果物の`vp check`: 成功（385ファイル、32個の`usecase.ts`）
- 必須12成果物・Mermaid・ID・更新日・trace検証: 成功（32機能、224工程Markdown）
- `pnpm typecheck`: 成功
- `pnpm test`: 成功（1ファイル、24テスト）
- `pnpm build`: 成功（2000 modules transformed）
- UI操作テスト: 未実行

ビルド成果物は約650.78 kBで、500 kBを超えるchunk警告が残る。機械検証の成功をUI受け入れ成功の代替にはしない。
