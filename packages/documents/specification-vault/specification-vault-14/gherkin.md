# フローノード詳細閲覧 — 受け入れ条件

```gherkin
Feature: フローノード詳細閲覧

  @SPECVAULT-14-REQ-01
  Scenario: ノードクリックで選択し再クリックまたはキャンバスクリックで解除する
    Given フローノード詳細閲覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then ノードクリックで選択し再クリックまたはキャンバスクリックで解除する

  @SPECVAULT-14-REQ-02
  Scenario: 種類・ラベル・説明を詳細パネルに表示する
    Given フローノード詳細閲覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 種類・ラベル・説明を詳細パネルに表示する

  @SPECVAULT-14-REQ-03
  Scenario: screen URLはノード固有値を優先し仕様書URLへフォールバックする
    Given フローノード詳細閲覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then screen URLはノード固有値を優先し仕様書URLへフォールバックする

  @SPECVAULT-14-REQ-04
  Scenario: 詳細パネルはmd以上で表示する
    Given フローノード詳細閲覧の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 詳細パネルはmd以上で表示する
```
