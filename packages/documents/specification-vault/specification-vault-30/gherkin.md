# TestCaseオンボーディングの受け入れ条件

```gherkin
Feature: TestCaseオンボーディング

  Scenario: 初回ツアーを進める
    Given ツアー未完了の利用者がTestCase Vaultを開く
    When 案内を順に進める
    Then 主要5操作点と再実行方法を理解できる

  Scenario: 対象要素へ案内する
    Given 検索ステップが表示される
    When ツアーがtargetを解決する
    Then 検索入力が案内対象として示される

  Scenario: ツアーを再実行する
    Given 以前にツアーを完了している
    When 設定から再生を選ぶ
    Then 同じ版のTestCaseツアーが再開する
```
