# 仕様書正準ディープリンクの受け入れ条件

```gherkin
Feature: 仕様書正準ディープリンク

  @SPECVAULT-09-SC-01 @SPECVAULT-09-REQ-01
  Scenario: 正準URL生成
    Given documentIdが成立している
    When 仕様書正準ディープリンクの対象操作を実行する
    Then 正準URL生成の期待結果だけが成立する

  @SPECVAULT-09-SC-02 @SPECVAULT-09-REQ-02
  Scenario: route復元
    Given route復元の前提が成立している
    When 仕様書正準ディープリンクの対象操作を実行する
    Then route復元の期待結果だけが成立する

  @SPECVAULT-09-SC-03 @SPECVAULT-09-REQ-03
  Scenario: 直リンク境界
    Given 直リンク境界の前提が成立している
    When 仕様書正準ディープリンクの対象操作を実行する
    Then 直リンク境界の期待結果だけが成立する

  @SPECVAULT-09-SC-04 @SPECVAULT-09-REQ-04
  Scenario: タブ履歴
    Given タブ履歴の前提が成立している
    When 仕様書正準ディープリンクの対象操作を実行する
    Then タブ履歴の期待結果だけが成立する
```
