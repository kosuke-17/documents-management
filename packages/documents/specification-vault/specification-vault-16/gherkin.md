# フロー接続のセッション編集 — 受け入れ条件

```gherkin
Feature: フロー接続のセッション編集

  @SPECVAULT-16-REQ-01
  Scenario: 接続元と異なる接続先を選びエッジ追加する
    Given フロー接続のセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 接続元と異なる接続先を選びエッジ追加する

  @SPECVAULT-16-REQ-02
  Scenario: 自己接続を追加しない
    Given フロー接続のセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 自己接続を追加しない

  @SPECVAULT-16-REQ-03
  Scenario: 編集モードでエッジを削除する
    Given フロー接続のセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 編集モードでエッジを削除する

  @SPECVAULT-16-REQ-04
  Scenario: 変更は現在のReactセッションだけへ反映し永続化しない
    Given フロー接続のセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 変更は現在のReactセッションだけへ反映し永続化しない
```
