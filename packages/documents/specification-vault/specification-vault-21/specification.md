# プロジェクト別テストケース一覧

- Document ID: `SPECIFICATION-VAULT-21`
- Feature ID: `SPECVAULT-21`
- Status: Review

更新日: 2026-09-01

## 目的

プロジェクト別テストケース一覧をREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-21-REQ-01` 選択projectIdのテストケースだけを一覧表示する。
2. `SPECVAULT-21-REQ-02` タイトル・タグ入口・未実行/実行中/完了状態を表示する。
3. `SPECVAULT-21-REQ-03` 項目選択で正準詳細URLを開く。
4. `SPECVAULT-21-REQ-04` 0件時に別プロジェクトの項目を混在させない。

## 依存

- `SPECIFICATION-VAULT-19`

## 実装根拠

- `apps/specification-vault/src/testcase-vault/App.tsx`
- `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx`
- `apps/specification-vault/src/testcase-vault/features/testcase/gherkinParser.ts`

## 制約・リスク

文書発見がDraftのため現行経路では一覧が空になり得る。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
