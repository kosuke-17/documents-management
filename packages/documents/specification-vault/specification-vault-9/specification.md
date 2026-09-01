# 仕様書正準ディープリンク

- Document ID: `SPECIFICATION-VAULT-9`
- Feature ID: `SPECVAULT-09`
- Status: Review

更新日: 2026-09-01

## 目的

documentIdを正準URLへ変換し、仕様書と各タブを直接開いて共有できるようにする。

## 機能要件

1. `SPECVAULT-09-REQ-01` documentIdを解析して/specification/:projectKey/:sequenceを生成する
2. `SPECVAULT-09-REQ-02` URLからdocumentIdとcontent・gherkin・testcase・flow・aidlcタブを復元する
3. `SPECVAULT-09-REQ-03` 別projectの直リンクではprojectを自動切替し、不明文書は安全な画面へ戻す
4. `SPECVAULT-09-REQ-04` タブ切替を履歴へ反映し、contentだけはbase URLとする

## 受け入れ条件

- [ ] `SPECVAULT-09-REQ-01` 正準URL生成を再現できる
- [ ] `SPECVAULT-09-REQ-02` route復元を再現できる
- [ ] `SPECVAULT-09-REQ-03` 直リンク境界を再現できる
- [ ] `SPECVAULT-09-REQ-04` タブ履歴を再現できる

## 非スコープ

TestCase側の正準routeと相互リンクは機能20・31で扱う。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
