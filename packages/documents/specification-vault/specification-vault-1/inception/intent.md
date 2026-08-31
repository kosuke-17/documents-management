# Intent: AI-DLC成果物とプロダクト文書の統合可視化

- Case ID: `CASE-01`
- Change key: `document-artifact-visualization`
- Gate: `4`

```mermaid
flowchart LR
  P[企画・要件] --> D[設計]
  D --> I[実装]
  I --> V[検証]
  V --> R[レビュー・記録]
  R --> P
```

この図は、AI-DLCで企画から検証までを一方向に消費するのではなく、検証結果を次の企画へ戻せる循環として扱うことを示す。今回の変更では、この循環の各記録を1つの機能ディレクトリに集約する。

## 解きたい課題

仕様書・Gherkin・テストケース・ユースケースと、AI-DLCの企画・設計・検証記録が別々の場所・形式に分散している。そのため、AIが企画から実装・検証まで進めても、成果物の関係と現在地を一つの機能単位で確認しにくい。

## 期待する価値と成功条件

- 1機能の成果物が `packages/documents/<product>/<product>-<number>/` に集約される。
- `specification.md`、`gherkin.md`、`testcase.md`、`usecase.ts` をSpecificationVault上で閲覧できる。
- `usecase.ts` は既存のフロー可視化で表示できる。
- `inception`、`construction`、`traceability.generated.json` も同じ機能コンテキストから確認できる。
- AI-DLCのinception/construction Markdownには、文章の関係や流れを理解できるMermaid図を必ず含める。
- AI-DLCの成果物ID・参照・必須ファイルを機械検証できる。
- 既存の `specifications/` / `testcases/` と既存URLを壊さない。

## 背景・根拠

- `engineering-coverage-map/.agents/skills/ai-dlc/` が、Inception、Construction、トレーサビリティ生成・検証の規約を定義している。
- 現在のアプリはTypeScriptデータを中心に表示し、プロダクト機能単位のMarkdownコロケーションを直接読み込んでいない。
- `packages/documents/okamu-agent/okamu-agent-1/` に4つの機能文書が存在する。

## 前提と制約

- AI-DLCの成果物は従来の `aidlc-docs/` ではなく、対象機能のドキュメントディレクトリ内に置く。
- `usecase.ts` は実行時に安全にimportできる静的なデータモジュールとする。
- Markdownは既存のMarkdown表示器を再利用する。
- LLM呼び出し自体はこのリポジトリの責務に含めず、Codex / Claude等のAIがこの規約に従って成果物を生成する。

## 非スコープ

- 外部LLM APIや自律エージェント実行基盤の実装
- DB永続化・共同編集・権限管理
- 既存の仕様書TypeScriptデータを一括でMarkdownへ変換する作業
- AI-DLCの人間承認Gateを廃止すること

## 未決事項

- 補助資料を画面上でどの粒度まで表示するか
- `traceability.generated.json` をグラフ表示するか、まずは検証結果とJSON閲覧に留めるか
