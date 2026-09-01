# ユーザーストーリー: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[ストーリー: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## `SPECVAULT-23-STORY-01`: 主要操作

- traces: `SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03`
- 利用者: 受け入れ条件を読む利用者
- 価値: Gherkinプレビューを開くことで、構造化されたシナリオとステップを読む。

## `SPECVAULT-23-STORY-02`: 境界を理解する

- traces: `SPECVAULT-23-REQ-04`
- 利用者: 実装・検証担当者
- 価値: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
