# TestCaseキーボード操作の受け入れ条件

```gherkin
Feature: TestCaseキーボード操作

  Scenario: タブを切り替える
    Given 詳細を開き入力欄へフォーカスしていない
    When Hキーを押す
    Then 履歴タブのURLと表示へ切り替わる

  Scenario: 一覧を上下移動する
    Given 検索後の一覧に複数ケースがある
    When 下キーを押す
    Then 次のケースを範囲内で選択する

  Scenario: 入力中の誤作動を防ぐ
    Given Gherkin編集欄へ入力中である
    When Nキーを押す
    Then 新規ケースを作らず文字入力として扱う
```
