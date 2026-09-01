# 文書整合性・障害可視化の受け入れ条件

```gherkin
Feature: 文書整合性・障害可視化

  Scenario: 4正本欠落を検出する
    Given 機能フォルダからgherkin.mdが欠けている
    When 文書バンドルを構築する
    Then 対象機能のerrorsに欠落理由が入る

  Scenario: 不正IDを拒否する
    Given 形式不正または重複documentIdがある
    When loaderを評価する
    Then 明示的なID検証エラーになる

  Scenario: 全成果物とtraceを検証する
    Given AI-DLC必須成果物またはtrace参照が欠けている
    When 文書検証CLIを実行する
    Then 欠落と参照元を特定した失敗になる

  Scenario: 障害を画面で確認する
    Given バンドルにerrorsがある
    When 機能詳細を開く
    Then 対象機能と原因が画面に表示される

  Scenario: 投影欠落を検出する
    Given schemaにurl等がありloader出力にない
    When 整合性検証を実行する
    Then 投影されないフィールドが報告される
```
