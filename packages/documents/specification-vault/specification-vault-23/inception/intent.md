# Intent: Gherkin構造化プレビュー

- Case ID: `SPECVAULT-23`
- Status: Review

```mermaid
flowchart LR
  A[意図: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## 解きたい課題

Gherkinをシナリオとステップへ分解し、構文色と折り畳みを備えた読み取りプレビューとして表示する。

## 成功条件

- `SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03` `SPECVAULT-23-REQ-04`がstory、unit、design、testへ追跡できる。
- 構造化されたシナリオとステップを読む。
- 現行境界を成功扱いで隠さない。

## 非スコープ

依存機能の再実装と、英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
