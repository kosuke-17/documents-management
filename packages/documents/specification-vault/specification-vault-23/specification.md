# Gherkin構造化プレビュー

- Document ID: `SPECIFICATION-VAULT-23`
- Feature ID: `SPECVAULT-23`
- Status: Review

更新日: 2026-09-01

## 目的

Gherkinをシナリオとステップへ分解し、構文色と折り畳みを備えた読み取りプレビューとして表示する。

## 機能要件

1. `SPECVAULT-23-REQ-01` `Background`、`Scenario`、`Scenario Outline`と英語ステップを解析する
2. `SPECVAULT-23-REQ-02` Scenario見出しがない場合もステップ列を1シナリオへフォールバックする
3. `SPECVAULT-23-REQ-03` Feature・見出し・Given/When/Then/And/Butを構文色付きで表示する
4. `SPECVAULT-23-REQ-04` Feature配下または個別Scenarioの本文を折り畳み・展開する

## 受け入れ条件

- [ ] `SPECVAULT-23-TC-01`: Background付きシナリオを解析する
- [ ] `SPECVAULT-23-TC-02`: 見出しなしGherkinを扱う
- [ ] `SPECVAULT-23-TC-03`: キーワードを色分けする
- [ ] `SPECVAULT-23-TC-04`: シナリオを折り畳む

## 依存

- `SPECIFICATION-VAULT-19`
- `SPECIFICATION-VAULT-20`

## 境界

英語キーワードだけを対象とし、Scenario OutlineのExamplesは行ごとに展開しない。
