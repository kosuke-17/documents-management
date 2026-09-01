# Intent: テストケース正準ルーティング

- Document ID: `SPECIFICATION-VAULT-20`
- Feature ID: `SPECVAULT-20`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart LR
  A[テストケース正準ルーティングを開始] --> B{詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする}
  B -->|主要経路| C[一覧を/testcase/:projectKeyとする]
  B -->|代替・制約| D[文書発見がDraftのため実データによる受入れが前提に依存する]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 解きたい課題

テストケース正準ルーティングを前後機能から分離し、利用価値と失敗条件を明確にする。

## 期待する価値

- 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする。
- 一覧を/testcase/:projectKeyとする。

## リスク

文書発見がDraftのため実データによる受入れが前提に依存する。
