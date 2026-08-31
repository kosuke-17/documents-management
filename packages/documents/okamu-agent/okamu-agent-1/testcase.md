# テストケース

- Document ID: `OKAMU-AGENT-3`
- 対応仕様: `OKAMU-AGENT-1`
- タグ: `chat`, `agent`

```gherkin
Feature: チャット
  ユーザーがエージェントと対話できること

  Background:
    Given チャット画面が開いている

  Scenario: メッセージの送信
    Given 入力欄にフォーカスがある
    When "今日の天気は？" と入力する
    And 送信ボタンをタップする
    Then メッセージが送信される
    And エージェントの応答が表示される
```
