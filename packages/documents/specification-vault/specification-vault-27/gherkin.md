# 新規テストケースのセッション作成の受け入れ条件

```gherkin
Feature: 新規テストケースのセッション作成

  Scenario: 最小テンプレートを作る
    Given プロジェクトの一覧を開いている
    When 新規テストケースを押す
    Then Featureと1 Scenarioを含むテンプレートが設定される

  Scenario: 暫定IDを割り当てる
    Given 同じprojectKeyの既存TestCaseがある
    When 新規ケースを作る
    Then 既存TestCase番号の次の空き番号が暫定利用される

  Scenario: 一覧へ追加して開く
    Given 新規ケースの入力が構成された
    When 作成処理を完了する
    Then ケースが一覧先頭へ追加され正準形式URLの詳細へ遷移する

  Scenario: 再読込で破棄する
    Given セッション内で新規ケースを作成済みである
    When ブラウザを再読込する
    Then 新規ケースは永続化されず初期一覧へ戻る
```
