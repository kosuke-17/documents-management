# テストケース正準ルーティング

- Document ID: `SPECIFICATION-VAULT-20`
- Feature ID: `SPECVAULT-20`
- Status: Review

更新日: 2026-09-01

## 目的

テストケース正準ルーティングをREADMEの依存順に従う独立機能として受け入れる。

## 機能要件

1. `SPECVAULT-20-REQ-01` 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする。
2. `SPECVAULT-20-REQ-02` 一覧を/testcase/:projectKeyとする。
3. `SPECVAULT-20-REQ-03` by-specification/:idを逆引きし正準URLへ置換する。
4. `SPECVAULT-20-REQ-04` 解決不能時は未作成状態を表示する。

## 依存

- `SPECIFICATION-VAULT-19`

## 実装根拠

- `apps/specification-vault/src/testcase-vault/App.tsx`
- `packages/domain/src/documentId.ts`

## 制約・リスク

文書発見がDraftのため実データによる受入れが前提に依存する。

## 非スコープ

依存機能の内部、後続機能、認証、サーバー永続化は含めない。
