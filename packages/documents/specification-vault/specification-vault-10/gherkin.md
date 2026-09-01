# Markdown仕様本文閲覧の受け入れ条件

```gherkin
Feature: Markdown仕様本文閲覧

  @SPECVAULT-10-SC-01 @SPECVAULT-10-REQ-01
  Scenario: Markdown要素描画
    Given Markdown本文が成立している
    When Markdown仕様本文閲覧の対象操作を実行する
    Then Markdown要素描画の期待結果だけが成立する

  @SPECVAULT-10-SC-02 @SPECVAULT-10-REQ-02
  Scenario: Gherkin表示
    Given Gherkin表示の前提が成立している
    When Markdown仕様本文閲覧の対象操作を実行する
    Then Gherkin表示の期待結果だけが成立する

  @SPECVAULT-10-SC-03 @SPECVAULT-10-REQ-03
  Scenario: section操作
    Given section操作の前提が成立している
    When Markdown仕様本文閲覧の対象操作を実行する
    Then section操作の期待結果だけが成立する

  @SPECVAULT-10-SC-04 @SPECVAULT-10-REQ-04
  Scenario: 閲覧状態初期化
    Given 閲覧状態初期化の前提が成立している
    When Markdown仕様本文閲覧の対象操作を実行する
    Then 閲覧状態初期化の期待結果だけが成立する
```
