# 手動確認履歴と進捗表示の受け入れ条件

```gherkin
Feature: 手動確認履歴と進捗表示

  Scenario: 手動確認を履歴へ残す
    Given 保存済みの未確認シナリオがある
    When 個別または一括チェックを押す
    Then scopeと時刻とシナリオ結果を持つ履歴が先頭へ追加される

  Scenario: 履歴詳細を展開する
    Given 確認履歴が保存されている
    When 履歴行を開く
    Then シナリオ別ステータスとステップ結果が表示される

  Scenario: 確認済みIDを同期する
    Given 一部シナリオを手動確認済みにする
    When ライブ状態が更新される
    Then passシナリオIDだけがcheckedIdsへ同期される

  Scenario: 一覧進捗を更新する
    Given 一部または全シナリオが確認済みである
    When 一覧を見る
    Then 件数に応じて実行中または完了が表示される
```
