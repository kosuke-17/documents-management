# テストケース文書の発見・正規化

- Document ID: `SPECIFICATION-VAULT-19`
- Feature ID: `SPECVAULT-19`
- Status: Draft

更新日: 2026-09-01

## 目的

テストケース文書の発見・正規化をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-19-REQ-01` loaderからの相対glob `../specifications/*/project.ts` でプロジェクト定義を発見する。
2. `SPECVAULT-19-REQ-02` loaderからの相対glob `../testcases/*/*.ts` でTestCaseを発見・正規化する。
3. `SPECVAULT-19-REQ-03` 正規化したdocumentIdの形式・欠落・重複を検証する。
4. `SPECVAULT-19-REQ-04` packages/documents経路との不整合解消まで成立済みと扱わない。

## 依存

- `SPECIFICATION-VAULT-2`
- `SPECIFICATION-VAULT-4`

## 実装根拠

- `apps/specification-vault/src/testcase-vault/loader.ts`
- `apps/specification-vault/src/testcase-vault/schema.ts`

## 制約・リスク

旧glob経路が現行packages/documents正本と不整合でデータを発見できない。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
