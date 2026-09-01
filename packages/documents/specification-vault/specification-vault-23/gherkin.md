# Gherkin構造化プレビューの受け入れ条件

```gherkin
Feature: Gherkin構造化プレビュー

  Scenario: Background付きシナリオを解析する
    Given BackgroundとScenarioを含むGherkinがある
    When プレビューを開く
    Then Backgroundステップと固有ステップが構造化表示される

  Scenario: 見出しなしGherkinを扱う
    Given Scenario見出しがなくステップだけがある
    When プレビューを開く
    Then 1つのフォールバックシナリオとして表示される

  Scenario: キーワードを色分けする
    Given FeatureとGiven When Thenを含むGherkinがある
    When プレビューを開く
    Then 見出しと各ステップキーワードが対応色で表示される

  Scenario: シナリオを折り畳む
    Given 複数シナリオが表示されている
    When FeatureまたはScenarioの開閉ボタンを押す
    Then 見出しを残して対象本文が折り畳みまたは展開される
```
