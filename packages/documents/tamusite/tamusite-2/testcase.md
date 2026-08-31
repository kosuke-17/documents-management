# テストケース

- Document ID: `TAMUSITE-16`
- 対応仕様: `TAMUSITE-2`
- タグ: `GitHub`, `AI-ROI`, `開発指標`, `生産性分析`

```gherkin
Feature: GitHub指標の閲覧

  Scenario: Settings未設定時に取得ボタンが無効になる
    Given ユーザーがSettings画面でまだ設定を保存していない
    When GitHub指標ページを開く
    Then 「指標を取得」ボタンは押せない状態で表示される
    And 「Settings を保存してください。」という注意メッセージが表示される

  Scenario: 指標の取得に成功する
    Given ユーザーがSettings画面で設定を保存済みである
    And GitHub指標ページを開いている
    When 「指標を取得」ボタンをクリックする
    Then ボタンが「取得中」表示に変わり、操作できなくなる
    And 取得完了後にステータスバッジが「取得済み」に変わる
    And PR数・コミット数・追加行数・削除行数のサマリーカードが表示される
    And プロジェクトアイテムの一覧テーブルが表示される

  Scenario: 取得済みデータをクリアする
    Given GitHub指標が取得済みの状態でページを開いている
    When 「クリア」ボタンをクリックする
    Then サマリーカードとテーブルが非表示になる
    And ステータスバッジが「未取得」に変わる

  Scenario: 取得エラーが発生する
    Given ユーザーがSettings画面で設定を保存済みである
    When 「指標を取得」ボタンをクリックして取得に失敗する
    Then エラーメッセージがボタンの横に表示される

  Scenario: プロジェクトアイテムのリンクを開く
    Given GitHub指標が取得済みでアイテム一覧が表示されている
    When アイテム名のリンクをクリックする
    Then GitHubの該当ページが新しいタブで開く
```
