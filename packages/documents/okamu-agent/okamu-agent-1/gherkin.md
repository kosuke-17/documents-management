# 受け入れ条件

```gherkin
Feature: チャット画面

  Scenario: ユーザーがメッセージを送信するとエージェントが返答する
    Given ユーザーが /session/:id を開いている
    When テキストを入力して送信する
    Then status が 'running' になり処理中インジケーターが表示される
    And エージェントの返答がチャットエリアに追加される
    And status が 'idle' に戻る

  Scenario: 処理中にユーザーが中断する
    Given status が 'running' の状態である
    When abort ボタンを押す
    Then エージェントの処理が停止する
    And status が 'idle' に戻る

  Scenario: ユーザーが新規チャットを作成する
    Given チャット画面が表示されている
    When サイドバーの新規チャットボタンを押す
    Then 新しいセッションIDが生成される
    And /session/:newId へ遷移する
    And チャットエリアが空の状態でリセットされる
```
