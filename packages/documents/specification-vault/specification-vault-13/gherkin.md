# フロー表示方向切替 — 受け入れ条件

```gherkin
Feature: フロー表示方向切替

  @SPECVAULT-13-REQ-01
  Scenario: horizontalとverticalを切り替える
    Given フロー表示方向切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then horizontalとverticalを切り替える

  @SPECVAULT-13-REQ-02
  Scenario: 選択方向をspecification-vault:flow-orientationへ保存し復元する
    Given フロー表示方向切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 選択方向をspecification-vault:flow-orientationへ保存し復元する

  @SPECVAULT-13-REQ-03
  Scenario: 方向に応じ座標・寸法・エッジ方向を再計算する
    Given フロー表示方向切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 方向に応じ座標・寸法・エッジ方向を再計算する
```
