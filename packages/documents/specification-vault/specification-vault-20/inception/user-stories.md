# ユーザーストーリー: テストケース正準ルーティング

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

## `SPECVAULT-20-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-20-REQ-01` `SPECVAULT-20-REQ-02` `SPECVAULT-20-REQ-03` `SPECVAULT-20-REQ-04`
- 利用者: 仕様またはテストを確認する利用者
- 価値: 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする、一覧を/testcase/:projectKeyとする。

## `SPECVAULT-20-STORY-02`: 制約を理解する

- traces: `SPECVAULT-20-REQ-01` `SPECVAULT-20-REQ-02` `SPECVAULT-20-REQ-03` `SPECVAULT-20-REQ-04`
- 利用者: 受け入れ担当者
- 価値: 文書発見がDraftのため実データによる受入れが前提に依存することを事前に判断できる。
