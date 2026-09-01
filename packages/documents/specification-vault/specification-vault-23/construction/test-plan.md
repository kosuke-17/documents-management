# テスト計画: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[テスト: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

| Test ID              | traces                | 実行方法                   | 期待結果                                                             | 状態   |
| -------------------- | --------------------- | -------------------------- | -------------------------------------------------------------------- | ------ |
| `SPECVAULT-23-TC-01` | `SPECVAULT-23-REQ-01` | 対応するコード確認とUI操作 | `Background`、`Scenario`、`Scenario Outline`と英語ステップを解析する | 未実行 |
| `SPECVAULT-23-TC-02` | `SPECVAULT-23-REQ-02` | 対応するコード確認とUI操作 | Scenario見出しがない場合もステップ列を1シナリオへフォールバックする  | 未実行 |
| `SPECVAULT-23-TC-03` | `SPECVAULT-23-REQ-03` | 対応するコード確認とUI操作 | Feature・見出し・Given/When/Then/And/Butを構文色付きで表示する       | 未実行 |
| `SPECVAULT-23-TC-04` | `SPECVAULT-23-REQ-04` | 対応するコード確認とUI操作 | Feature配下または個別Scenarioの本文を折り畳み・展開する              | 未実行 |

## 実行予定

型チェック、ビルド、既存テスト、文書検証、trace検証は検証担当が実測後に記録する。UIテストが存在しない操作は未実行のまま区別する。

## 残余リスク

英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。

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
