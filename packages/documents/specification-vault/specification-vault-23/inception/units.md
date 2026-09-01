# 実装ユニット: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[ユニット: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

| Unit ID                | traces                                                                                  | 責務                 | 実装                                                                                                                                                                  | 状態     |
| ---------------------- | --------------------------------------------------------------------------------------- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-23-UNIT-01` | `SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03` `SPECVAULT-23-REQ-04` | 現行機能の主要処理   | `apps/specification-vault/src/testcase-vault/features/testcase/gherkinParser.ts`<br>`apps/specification-vault/src/testcase-vault/features/testcase/GherkinEditor.tsx` | 実装済み |
| `SPECVAULT-23-UNIT-02` | `SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03` `SPECVAULT-23-REQ-04` | 文書化と受け入れ記録 | 本機能ディレクトリ                                                                                                                                                    | 承認済み |

## 実装境界

英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
