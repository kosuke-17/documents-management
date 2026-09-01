# 設計: Gherkin構造化プレビュー

```mermaid
flowchart LR
  A[設計: Gherkin構造化プレビュー] --> B[Gherkinプレビューを開く]
  B --> C[構造化されたシナリオとステップを読む]
  C --> D[境界: 英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。]
```

この図は左から右へ読み、Gherkin構造化プレビューの入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-23-DES-01` (`SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03` `SPECVAULT-23-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/gherkinParser.ts` が状態と制御を担う。
- `SPECVAULT-23-DES-02` (`SPECVAULT-23-REQ-01` `SPECVAULT-23-REQ-02` `SPECVAULT-23-REQ-03` `SPECVAULT-23-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/GherkinEditor.tsx` が表示または補助処理を担う。

## 制御フロー

1. Gherkinプレビューを開く。
2. 現行状態と入力を評価する。
3. 構造化されたシナリオとステップを読む。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
