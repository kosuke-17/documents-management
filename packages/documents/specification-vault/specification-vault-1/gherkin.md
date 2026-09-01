# 統合Webアプリ基盤 — 受け入れ条件

```gherkin
Feature: 統合Webアプリ基盤

  @SPECVAULT-01-REQ-01
  Scenario: Reactアプリを共通ルーター配下へmountする
    Given HTMLにroot要素がある
    When Webアプリを起動する
    Then root要素へReactアプリがmountされる
    And BrowserRouterの内側でAppRouterが描画される

  @SPECVAULT-01-REQ-02
  Scenario Outline: TestCase Vaultのpathnameを振り分ける
    Given Webアプリが起動している
    When pathnameが <pathname> である
    Then TestCaseAppが表示される

    Examples:
      | pathname |
      | /testcase |
      | /testcase/SAMPLE |
      | /testcase/SAMPLE/15 |
      | /testcase/SAMPLE/15/history |

  @SPECVAULT-01-REQ-03
  Scenario Outline: それ以外のpathnameをSpecification Vaultへ振り分ける
    Given Webアプリが起動している
    When pathnameが <pathname> である
    Then SpecificationAppが表示される

    Examples:
      | pathname |
      | / |
      | /specification/SAMPLE/1 |
      | /specification/SAMPLE/1/flow |

  @SPECVAULT-01-REQ-04
  Scenario: 単一アプリを同じworkspaceスクリプトで扱う
    Given specification-vault workspaceを操作する
    When devまたはpreviewを実行する
    Then 単一のWebアプリが127.0.0.1のport 5173で起動する
    And port 5173が使用中なら別portへ自動変更せず失敗する
    When buildを実行する
    Then 同じWebアプリが型チェック後にビルドされる
```
