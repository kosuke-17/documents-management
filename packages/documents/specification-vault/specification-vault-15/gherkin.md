# フローノードのセッション編集 — 受け入れ条件

```gherkin
Feature: フローノードのセッション編集

  @SPECVAULT-15-REQ-01
  Scenario: 編集モードで種類とラベルを指定してノード追加する
    Given フローノードのセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 編集モードで種類とラベルを指定してノード追加する

  @SPECVAULT-15-REQ-02
  Scenario: ラベル・説明・screen URL・画像URLを更新する
    Given フローノードのセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then ラベル・説明・screen URL・画像URLを更新する

  @SPECVAULT-15-REQ-03
  Scenario: ノード削除時に関連エッジも除去する
    Given フローノードのセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then ノード削除時に関連エッジも除去する

  @SPECVAULT-15-REQ-04
  Scenario: 変更は現在のReactセッションだけへ反映し永続化しない
    Given フローノードのセッション編集の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 変更は現在のReactセッションだけへ反映し永続化しない
```
