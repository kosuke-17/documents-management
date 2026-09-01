# 文書ID・共通ドメイン契約の受け入れ条件

```gherkin
Feature: 文書ID・共通ドメイン契約

  @SPECVAULT-02-SC-01 @SPECVAULT-02-REQ-01
  Scenario: 正準ID生成・解析
    Given 文書データが成立している
    When 文書ID・共通ドメイン契約の対象操作を実行する
    Then 正準ID生成・解析の期待結果だけが成立する

  @SPECVAULT-02-SC-02 @SPECVAULT-02-REQ-02
  Scenario: 共通型の参照
    Given 共通型の参照の前提が成立している
    When 文書ID・共通ドメイン契約の対象操作を実行する
    Then 共通型の参照の期待結果だけが成立する

  @SPECVAULT-02-SC-03 @SPECVAULT-02-REQ-03
  Scenario: ID整合性検証
    Given ID整合性検証の前提が成立している
    When 文書ID・共通ドメイン契約の対象操作を実行する
    Then ID整合性検証の期待結果だけが成立する
```
