# タグ絞り込みファーストビューの受け入れ条件

```gherkin
Feature: タグ絞り込みファーストビュー

  @SPECVAULT-08-SC-01 @SPECVAULT-08-REQ-01
  Scenario: タグ候補生成
    Given Project概要が成立している
    When タグ絞り込みファーストビューの対象操作を実行する
    Then タグ候補生成の期待結果だけが成立する

  @SPECVAULT-08-SC-02 @SPECVAULT-08-REQ-02
  Scenario: タグtoggle
    Given タグtoggleの前提が成立している
    When タグ絞り込みファーストビューの対象操作を実行する
    Then タグtoggleの期待結果だけが成立する

  @SPECVAULT-08-SC-03 @SPECVAULT-08-REQ-03
  Scenario: 複合絞り込み
    Given 複合絞り込みの前提が成立している
    When タグ絞り込みファーストビューの対象操作を実行する
    Then 複合絞り込みの期待結果だけが成立する
```
