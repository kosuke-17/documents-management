# Specificationオンボーディング — 受け入れ条件

```gherkin
Feature: Specificationオンボーディング

  @SPECVAULT-18-REQ-01
  Scenario: 概要・プロジェクト・検索・一覧・設定を順に案内する
    Given Specificationオンボーディングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then 概要・プロジェクト・検索・一覧・設定を順に案内する

  @SPECVAULT-18-REQ-02
  Scenario: data-tour属性で案内対象を特定する
    Given Specificationオンボーディングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then data-tour属性で案内対象を特定する

  @SPECVAULT-18-REQ-03
  Scenario: 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する
    Given Specificationオンボーディングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する
```
