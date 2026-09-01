# Specificationモバイル一覧・詳細切替 — 受け入れ条件

```gherkin
Feature: Specificationモバイル一覧・詳細切替

  @SPECVAULT-17-REQ-01
  Scenario: 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する
    Given Specificationモバイル一覧・詳細切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 768px未満では未選択時に一覧だけ選択時に詳細だけを表示する

  @SPECVAULT-17-REQ-02
  Scenario: モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る
    Given Specificationモバイル一覧・詳細切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る

  @SPECVAULT-17-REQ-03
  Scenario: 768px以上では一覧と詳細を2ペイン表示する
    Given Specificationモバイル一覧・詳細切替の依存機能が利用できる
    When 利用者が対象操作を行う
    Then 768px以上では一覧と詳細を2ペイン表示する
```
