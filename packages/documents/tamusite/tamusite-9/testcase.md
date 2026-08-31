# テストケース

- Document ID: `TAMUSITE-23`
- 対応仕様: `TAMUSITE-9`
- タグ: `デザインシステム`, `開発者向け`, `UIカタログ`, `デザイントークン`

```gherkin
Feature: デザインシステムの閲覧

  Scenario: 初期表示でFoundationカテゴリが表示される
    Given ユーザーが /design-system を開く
    Then カテゴリ切り替えボタンの「Foundation」が選択状態になっている
    And Colors・Typography・Spacing・Shadows・Glass Effects・Animations のセクションが表示される
    And サイドバーにFoundationのセクション一覧が表示される

  Scenario: カテゴリを切り替えるとセクションが切り替わる
    Given ユーザーが /design-system を開いている
    When 「Components」カテゴリボタンをクリックする
    Then Link・Tooltip・Card・Dropdown・Tabs・CodeBlock・MarkdownPreview・Header のセクションが表示される
    And 「Foundation」のセクションは表示されない

  Scenario: サイドバーのリンクでセクションへジャンプする
    Given 大画面でFoundationカテゴリを表示している
    When サイドバーの「Shadows」をクリックする
    Then Shadowsセクションの位置までスクロールする

  Scenario: Featuresカテゴリに切り替える
    Given ユーザーが /design-system を開いている
    When 「Features」カテゴリボタンをクリックする
    Then Top・Blog Search・Roadmap のセクションが表示される
```
