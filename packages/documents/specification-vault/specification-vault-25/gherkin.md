# シナリオ単位の手動確認の受け入れ条件

```gherkin
Feature: シナリオ単位の手動確認

  Scenario: 個別シナリオを確認する
    Given 保存済みGherkinにステップ付きScenarioがある
    When そのScenarioのチェックを押す
    Then 全ステップがpassになりScenarioが確認済みになる

  Scenario: Featureを一括確認する
    Given 未確認シナリオが複数ある
    When Featureのチェックを押す
    Then チェック可能な全シナリオが確認済みになる

  Scenario: 一部確認を表示する
    Given 複数シナリオの一部だけが確認済みである
    When Featureチェックを見る
    Then Featureチェックがpartial状態で表示される

  Scenario: 未保存中の確認を防ぐ
    Given Gherkinに未保存変更がある
    When 確認チェックを操作しようとする
    Then 操作が無効で保存を促す説明が出る
```
