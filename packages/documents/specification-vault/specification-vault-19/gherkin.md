# テストケース文書の発見・正規化 — 受け入れ条件

```gherkin
Feature: テストケース文書の発見・正規化

  @SPECVAULT-19-REQ-01
  Scenario: ../specifications/*/project.tsからプロジェクト定義を発見する
    Given テストケース文書の発見・正規化の依存機能が利用できる
    When 利用者が対象操作を行う
    Then ../specifications/*/project.tsからプロジェクト定義を発見する

  @SPECVAULT-19-REQ-02
  Scenario: ../testcases/*/*.tsをTestCaseへ正規化する
    Given テストケース文書の発見・正規化の依存機能が利用できる
    When 利用者が対象操作を行う
    Then ../testcases/*/*.tsをTestCaseへ正規化する

  @SPECVAULT-19-REQ-03
  Scenario: 正規化したdocumentIdの形式・欠落・重複を検証する
    Given テストケース文書の発見・正規化の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 正規化したdocumentIdの形式・欠落・重複を検証する

  @SPECVAULT-19-REQ-04
  Scenario: packages/documents経路との不整合解消まで成立済みと扱わない
    Given テストケース文書の発見・正規化の依存機能が利用できる
    When 利用者が対象操作を行う
    Then packages/documents経路との不整合解消まで成立済みと扱わない
```
