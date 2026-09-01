# SpecificationとTestCaseの相互リンク

- Document ID: `SPECIFICATION-VAULT-31`
- Feature ID: `SPECVAULT-31`
- Status: Partial

更新日: 2026-09-01

## 目的

SpecificationのdocumentIdとTestCaseのspecificationIdを使い、両アプリ間のリンクと逆引きを行う。

## 機能要件

1. `SPECVAULT-31-REQ-01` Specificationから`/testcase/by-specification/:documentId`へのリンクを生成する
2. `SPECVAULT-31-REQ-02` TestCase側でspecificationIdを逆引きし、解決時は正準TestCase URLへ置換する
3. `SPECVAULT-31-REQ-03` 未解決の逆引きは無関係なケースへフォールバックせず未作成を表示する
4. `SPECVAULT-31-REQ-04` TestCaseのspecificationIdからSpecification正準URLへの戻りリンクを生成する

## 受け入れ条件

- [ ] `SPECVAULT-31-TC-01`: 仕様から対応テストへ進む
- [ ] `SPECVAULT-31-TC-02`: 対応テスト未作成を知る
- [ ] `SPECVAULT-31-TC-03`: テストから仕様へ戻る
- [ ] `SPECVAULT-31-TC-04`: 移行後データの不整合を扱う

## 依存

- `SPECIFICATION-VAULT-9`
- `SPECIFICATION-VAULT-19`
- `SPECIFICATION-VAULT-20`

## 境界

UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。
