# 仕様書テキスト検索の受け入れ条件

```gherkin
Feature: 仕様書テキスト検索

  @SPECVAULT-07-SC-01 @SPECVAULT-07-REQ-01
  Scenario: 検索語正規化
    Given 検索入力が成立している
    When 仕様書テキスト検索の対象操作を実行する
    Then 検索語正規化の期待結果だけが成立する

  @SPECVAULT-07-SC-02 @SPECVAULT-07-REQ-02
  Scenario: 複数属性検索
    Given 複数属性検索の前提が成立している
    When 仕様書テキスト検索の対象操作を実行する
    Then 複数属性検索の期待結果だけが成立する

  @SPECVAULT-07-SC-03 @SPECVAULT-07-REQ-03
  Scenario: 検索状態管理
    Given 検索状態管理の前提が成立している
    When 仕様書テキスト検索の対象操作を実行する
    Then 検索状態管理の期待結果だけが成立する
```
