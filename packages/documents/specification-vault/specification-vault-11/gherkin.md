# 関連ドキュメントタブ閲覧の受け入れ条件

```gherkin
Feature: 関連ドキュメントタブ閲覧

  @SPECVAULT-11-SC-01 @SPECVAULT-11-REQ-01
  Scenario: 関連文書タブ
    Given FeatureDocumentが成立している
    When 関連ドキュメントタブ閲覧の対象操作を実行する
    Then 関連文書タブの期待結果だけが成立する

  @SPECVAULT-11-SC-02 @SPECVAULT-11-REQ-02
  Scenario: 欠落表示
    Given 欠落表示の前提が成立している
    When 関連ドキュメントタブ閲覧の対象操作を実行する
    Then 欠落表示の期待結果だけが成立する

  @SPECVAULT-11-SC-03 @SPECVAULT-11-REQ-03
  Scenario: nested AI-DLC閲覧
    Given nested AI-DLC閲覧の前提が成立している
    When 関連ドキュメントタブ閲覧の対象操作を実行する
    Then nested AI-DLC閲覧の期待結果だけが成立する

  @SPECVAULT-11-SC-04 @SPECVAULT-11-REQ-04
  Scenario: traceability閲覧
    Given traceability閲覧の前提が成立している
    When 関連ドキュメントタブ閲覧の対象操作を実行する
    Then traceability閲覧の期待結果だけが成立する
```
