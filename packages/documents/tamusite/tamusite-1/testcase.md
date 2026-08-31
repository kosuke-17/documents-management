# テストケース

- Document ID: `TAMUSITE-15`
- 対応仕様: `TAMUSITE-1`
- タグ: `AI-ROI`, `ダッシュボード`, `KPI`, `業務代替率`, `投資対効果`

```gherkin
Feature: AI-ROI ダッシュボードの閲覧

  Scenario: データがすべて揃っている場合にKPIが表示される
    Given Settings・GitHub・Usage Events のデータがすべて保存されている
    When ユーザーが /ai-roi を開く
    Then 業務代替率・Cursor 関連費用・純効果・AI-ROI の4枚のKPIカードが表示される
    And 各KPIカードに数値と補足情報が表示される
    And 警告・ブロッカーエリアには何も表示されない

  Scenario: データが不足している場合に警告が表示される
    Given Settings・GitHub・Usage Events のいずれかが未設定または未取込である
    When ユーザーが /ai-roi を開く
    Then KPIカードの値が「-」または暫定値で表示される
    And 警告・ブロッカーエリアに不足データの案内が表示される
    And 該当するサブページ導線カードのステータスが「未設定」「未取得」「未取込」と表示される

  Scenario: サブページへ移動できる
    Given ユーザーが /ai-roi を開いている
    When ユーザーがナビゲーションバーの「Settings」タブをクリックする
    Then /ai-roi/settings へ遷移する

  Scenario: 導線カードからサブページへ移動できる
    Given ユーザーが /ai-roi を開いている
    When ユーザーが「GitHub」導線カードをクリックする
    Then /ai-roi/github へ遷移する

  Scenario: 現在のタブがハイライト表示される
    Given ユーザーが /ai-roi を開いている
    When ナビゲーションバーが表示される
    Then「Dashboard」タブだけがアクティブスタイルで表示される
```
