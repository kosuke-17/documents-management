# テスト計画: 文書整合性・障害可視化

```mermaid
flowchart LR
  A[テスト: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Test ID              | traces                | 実行方法                     | 期待結果                                                                  | 状態   |
| -------------------- | --------------------- | ---------------------------- | ------------------------------------------------------------------------- | ------ |
| `SPECVAULT-32-TC-01` | `SPECVAULT-32-REQ-01` | 対応コード確認と受け入れ操作 | 4正本の欠落を機能バンドルのerrorsへ収集する                               | 未実行 |
| `SPECVAULT-32-TC-02` | `SPECVAULT-32-REQ-02` | 対応コード確認と受け入れ操作 | Specification/TestCaseのdocumentId形式と重複をロード境界で拒否する        | 未実行 |
| `SPECVAULT-32-TC-03` | `SPECVAULT-32-REQ-03` | 対応コード確認と受け入れ操作 | CLIで12必須成果物、番号、Mermaid、trace参照、Markdown記載ID一致を検証する | 未実行 |
| `SPECVAULT-32-TC-04` | `SPECVAULT-32-REQ-04` | 対応コード確認と受け入れ操作 | バンドルerrorsとtrace障害を機能詳細画面へ表示する                         | 未実行 |
| `SPECVAULT-32-TC-05` | `SPECVAULT-32-REQ-05` | 対応コード確認と受け入れ操作 | url・queryParams・codeRefs・source等の投影欠落を検出可能にする            | 未実行 |

## 実行予定

型チェック、ビルド、既存テスト、文書検証、trace検証は検証担当が実測後に記録する。UIテストが存在しない操作は未実行として残す。

## 残余リスク

Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。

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
