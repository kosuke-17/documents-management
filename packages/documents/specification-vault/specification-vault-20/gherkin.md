# テストケース正準ルーティング — 受け入れ条件

```gherkin
Feature: テストケース正準ルーティング

  @SPECVAULT-20-REQ-01
  Scenario: 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする
    Given テストケース正準ルーティングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする

  @SPECVAULT-20-REQ-02
  Scenario: 一覧を/testcase/:projectKeyとする
    Given テストケース正準ルーティングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then 一覧を/testcase/:projectKeyとする

  @SPECVAULT-20-REQ-03
  Scenario: by-specification/:idを逆引きし正準URLへ置換する
    Given テストケース正準ルーティングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then by-specification/:idを逆引きし正準URLへ置換する

  @SPECVAULT-20-REQ-04
  Scenario: 解決不能時は未作成状態を表示する
    Given テストケース正準ルーティングの依存機能が利用できる
    When 利用者が対象操作を行う
    Then 解決不能時は未作成状態を表示する
```
