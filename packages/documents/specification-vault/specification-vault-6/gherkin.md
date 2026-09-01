# プロジェクト別仕様書一覧の受け入れ条件

```gherkin
Feature: プロジェクト別仕様書一覧

  @SPECVAULT-06-SC-01 @SPECVAULT-06-REQ-01
  Scenario: project別一覧
    Given Project選択が成立している
    When プロジェクト別仕様書一覧の対象操作を実行する
    Then project別一覧の期待結果だけが成立する

  @SPECVAULT-06-SC-02 @SPECVAULT-06-REQ-02
  Scenario: 一覧項目と選択
    Given 一覧項目と選択の前提が成立している
    When プロジェクト別仕様書一覧の対象操作を実行する
    Then 一覧項目と選択の期待結果だけが成立する

  @SPECVAULT-06-SC-03 @SPECVAULT-06-REQ-03
  Scenario: project切替
    Given project切替の前提が成立している
    When プロジェクト別仕様書一覧の対象操作を実行する
    Then project切替の期待結果だけが成立する
```
