# テストケース

- Document ID: `TAMUSITE-28`
- 対応仕様: `TAMUSITE-14`
- タグ: `学習`, `ゲーム`, `ロードマップ`, `ワールドマップ`, `ステージ`

```gherkin
Feature: 学習ロードマップ（ワールドマップ）

  Scenario: マップを開くとステージ一覧が表示される
    Given ユーザーがワールドマップ画面を開いている
    Then 「WORLD 1」というタイトルが表示される
    And Stage 1-1 から Stage 1-5 までのステージアイコンが横並びに表示される
    And 各ステージにはステージ名とテーマ説明が表示される

  Scenario: クリア済みステージを選択できる
    Given ユーザーがワールドマップ画面を開いている
    And 「Stage 1-1（HTML基礎）」はクリア済みである
    When ユーザーが Stage 1-1 のアイコンをクリックする
    Then Stage 1-1 の詳細ページへ移動する

  Scenario: 現在取り組み中のステージにプレイヤーアイコンが表示される
    Given ユーザーがワールドマップ画面を開いている
    Then 「Stage 1-3（JavaScript基礎）」の上にプレイヤーアイコンがバウンスしながら表示される

  Scenario: ロック中のステージは選択できない
    Given ユーザーがワールドマップ画面を開いている
    And 「Stage 1-4（TypeScript入門）」はロック中である
    When ユーザーが Stage 1-4 のアイコンをクリックする
    Then ページ遷移は発生しない
```
