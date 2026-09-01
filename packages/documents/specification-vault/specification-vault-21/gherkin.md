# プロジェクト別テストケース一覧 — 受け入れ条件

```gherkin
Feature: プロジェクト別テストケース一覧

  @SPECVAULT-21-REQ-01
  Scenario: 選択projectIdのテストケースだけを一覧表示する
    Given プロジェクト別テストケース一覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 選択projectIdのテストケースだけを一覧表示する

  @SPECVAULT-21-REQ-02
  Scenario: タイトル・タグ入口・未実行/実行中/完了状態を表示する
    Given プロジェクト別テストケース一覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then タイトル・タグ入口・未実行/実行中/完了状態を表示する

  @SPECVAULT-21-REQ-03
  Scenario: 項目選択で正準詳細URLを開く
    Given プロジェクト別テストケース一覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 項目選択で正準詳細URLを開く

  @SPECVAULT-21-REQ-04
  Scenario: 0件時に別プロジェクトの項目を混在させない
    Given プロジェクト別テストケース一覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 0件時に別プロジェクトの項目を混在させない
```
