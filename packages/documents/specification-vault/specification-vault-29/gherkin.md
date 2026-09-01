# TestCaseモバイル一覧・詳細切替の受け入れ条件

```gherkin
Feature: TestCaseモバイル一覧・詳細切替

  Scenario: モバイル判定を更新する
    Given ブラウザ幅が変更可能である
    When 幅を768px未満へ変更する
    Then モバイル用shellが選択される

  Scenario: 一覧から詳細へ進む
    Given モバイル幅でプロジェクト一覧を開いている
    When ケースを選択する
    Then 一覧が隠れ詳細またはnot-foundだけが表示される

  Scenario: 詳細から一覧へ戻る
    Given モバイル幅で詳細を開いている
    When 戻るボタンを押す
    Then 同じプロジェクトの一覧URLへ戻る

  Scenario: URL情報をモバイル表示する
    Given クエリ付き画面URLを持つケースをモバイルで開く
    When URL詳細を展開する
    Then タップ可能な操作と折返した完全URLが表示される
```
