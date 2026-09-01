# 判断記録: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[判断: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## `SPECVAULT-23-DEC-01`: 現行実装を機能境界にする

- Status: Accepted
- 判断: Gherkinをシナリオとステップへ分解し、構文色と折り畳みを備えた読み取りプレビューとして表示する。
- 理由: READMEの依存順に沿って独立受け入れ可能な責務へ限定する。

## `SPECVAULT-23-DEC-02`: 制約を明示する

- Status: Accepted
- 判断: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
- 理由: 現在存在しない永続化・自動化・拡張挙動を実装済みと誤認させない。
