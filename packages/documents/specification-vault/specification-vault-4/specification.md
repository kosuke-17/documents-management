# packages/documents文書バンドル読込

- Document ID: `SPECIFICATION-VAULT-4`
- Feature ID: `SPECVAULT-04`
- Status: Review

更新日: 2026-09-01

## 目的

packages/documentsの機能ディレクトリから主文書とUsecaseを発見し、機能単位のバンドルとして扱う。

## 機能要件

1. `SPECVAULT-04-REQ-01` packages/documents直下のfeatureごとにMarkdownとusecase.tsをeager loadする
2. `SPECVAULT-04-REQ-02` product・feature・末尾連番から文書IDを導出して同一バンドルへ集約する
3. `SPECVAULT-04-REQ-03` specification、gherkin、testcase、usecaseの欠落をerrorsへ記録する

## 受け入れ条件

- [ ] `SPECVAULT-04-REQ-01` 成果物発見を再現できる
- [ ] `SPECVAULT-04-REQ-02` バンドル集約を再現できる
- [ ] `SPECVAULT-04-REQ-03` 欠落診断を再現できる

## 非スコープ

nested AI-DLC MarkdownとJSONの表示契約は機能11で扱う。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
