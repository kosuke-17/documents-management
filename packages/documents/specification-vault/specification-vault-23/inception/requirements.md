# 要件: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[要件: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

| Requirement ID        | 要件                                                                 | 実装根拠                             |
| --------------------- | -------------------------------------------------------------------- | ------------------------------------ |
| `SPECVAULT-23-REQ-01` | `Background`、`Scenario`、`Scenario Outline`と英語ステップを解析する | `gherkinParser.ts`の`getScenarios`   |
| `SPECVAULT-23-REQ-02` | Scenario見出しがない場合もステップ列を1シナリオへフォールバックする  | `gherkinParser.ts`のfallback         |
| `SPECVAULT-23-REQ-03` | Feature・見出し・Given/When/Then/And/Butを構文色付きで表示する       | `highlightLine`, `GherkinEditor.tsx` |
| `SPECVAULT-23-REQ-04` | Feature配下または個別Scenarioの本文を折り畳み・展開する              | `GherkinEditor.tsx`の`Preview`       |

## 制約

- 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
- 依存する機能の責務をこの機能へ重複実装しない。
