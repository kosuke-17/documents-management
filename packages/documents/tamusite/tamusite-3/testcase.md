# テストケース

- Document ID: `TAMUSITE-17`
- 対応仕様: `TAMUSITE-3`
- タグ: `AI-ROI`, `レポート`, `KPI`, `費用対効果`, `経営判断`

```gherkin
Feature: AI-ROI レポートの閲覧

  Scenario: レポートページを開くと主要KPIが表示される
    Given ユーザーがAI-ROI設定・GitHub情報・利用実績を保存済みである
    When ユーザーが /ai-roi/report にアクセスする
    Then レポートタイトルと生成日時が表示される
    And エグゼクティブサマリーが表示される
    And 代替率・費用・純効果・ROI の4枚のKPIカードが表示される

  Scenario: KPIカードで推定値と実測値が区別できる
    Given レポートページが表示されている
    When ユーザーがKPIカードを確認する
    Then 費用カードには「実測値」タグが表示される
    And 代替率・純効果・ROI カードには「推定値」タグが表示される

  Scenario: リスクログにブロッカーと警告が表示される
    Given レポートページが表示されている
    When ユーザーがリスクログセクションを確認する
    Then ブロッカーおよび警告の一覧が表示される

  Scenario: データ品質改善 TODO が表示される
    Given レポートページが表示されている
    When ユーザーがデータ品質改善 TODO セクションを確認する
    Then 改善すべき点がリスト形式で表示される

  Scenario: ナビゲーションで他の画面に移動できる
    Given レポートページが表示されている
    When ユーザーがナビゲーションバーの「Dashboard」タブをクリックする
    Then AI-ROI ダッシュボード画面に遷移する
```
