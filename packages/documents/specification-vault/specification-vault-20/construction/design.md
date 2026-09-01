# 設計: テストケース正準ルーティング

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/testcase-vault/App.tsx]
  CONTROL --> VIEW[packages/domain/src/documentId.ts]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[文書発見がDraftのため実データによる受入れが前提に依存する]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-20-DES-01`: `apps/specification-vault/src/testcase-vault/App.tsx`が主要制御を担う。
- `SPECVAULT-20-DES-02`: `packages/domain/src/documentId.ts`が表示・補助を担う。

## 制御フロー

1. 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする。
2. 一覧を/testcase/:projectKeyとする。
3. by-specification/:idを逆引きし正準URLへ置換する。
4. 解決不能時は未作成状態を表示する。

## 失敗条件

文書発見がDraftのため実データによる受入れが前提に依存する。
