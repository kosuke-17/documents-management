# SpecificationとTestCaseの相互リンクの受け入れ条件

```gherkin
Feature: SpecificationとTestCaseの相互リンク

  Scenario: 仕様から対応テストへ進む
    Given TestCase loaderに同じspecificationIdのケースがある
    When 仕様のテストリンクを開く
    Then 対応TestCaseの正準URLへ置換される

  Scenario: 対応テスト未作成を知る
    Given 同じspecificationIdのTestCaseがloaderにない
    When 仕様のテストリンクを開く
    Then 未作成メッセージが表示される

  Scenario: テストから仕様へ戻る
    Given TestCaseに有効なspecificationIdがある
    When 仕様を見るリンクを開く
    Then Specificationの正準URLへ移動する

  Scenario: 移行後データの不整合を扱う
    Given 対応関係がpackages/documentsにだけ存在する
    When 相互リンクを開く
    Then 現行loaderでは逆引きできず部分実装として扱われる
```
