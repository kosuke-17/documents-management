# 要件: 文書整合性・障害可視化

```mermaid
flowchart LR
  A[要件: 文書整合性・障害可視化] --> B[文書検証を実行してアプリで障害を確認する]
  B --> C[不整合のある機能と原因を特定する]
  C --> D[現行境界]
```

この図は左から右へ読み、文書整合性・障害可視化の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Requirement ID        | 要件                                                                      | 実装根拠                                            |
| --------------------- | ------------------------------------------------------------------------- | --------------------------------------------------- |
| `SPECVAULT-32-REQ-01` | 4正本の欠落を機能バンドルのerrorsへ収集する                               | `src/documents.ts`                                  |
| `SPECVAULT-32-REQ-02` | Specification/TestCaseのdocumentId形式と重複をロード境界で拒否する        | 各`loader.ts`, domain `assertUniqueDocumentIds`     |
| `SPECVAULT-32-REQ-03` | CLIで12必須成果物、番号、Mermaid、trace参照、Markdown記載ID一致を検証する | `scripts/validate-document-bundles.mjs`の拡張が必要 |
| `SPECVAULT-32-REQ-04` | バンドルerrorsとtrace障害を機能詳細画面へ表示する                         | 現行UIは`FeatureDocument.errors`を表示していない    |
| `SPECVAULT-32-REQ-05` | url・queryParams・codeRefs・source等の投影欠落を検出可能にする            | `src/loader.ts`とschemaの差分                       |

## 制約

- Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。
- READMEの依存順を越えて後続責務を取り込まない。
