# 要件: テストケース正準ルーティング

- Document ID: `SPECIFICATION-VAULT-20`
- Feature ID: `SPECVAULT-20`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart TD
  R1[REQ-01 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする]
  R2[REQ-02 一覧を/testcase/:projectKeyとする]
  R3[REQ-03 by-specification/:idを逆引きし正準URLへ置換する]
  R4[REQ-04 解決不能時は未作成状態を表示する]
  R1 --> R2
  R1 --> R3
  R1 --> R4
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

| Requirement ID        | 要件                                                             | 優先度 | Test    |
| --------------------- | ---------------------------------------------------------------- | ------ | ------- |
| `SPECVAULT-20-REQ-01` | 詳細を/testcase/:projectKey/:sequenceとしhistoryを任意末尾にする | 必須   | `TC-01` |
| `SPECVAULT-20-REQ-02` | 一覧を/testcase/:projectKeyとする                                | 必須   | `TC-02` |
| `SPECVAULT-20-REQ-03` | by-specification/:idを逆引きし正準URLへ置換する                  | 必須   | `TC-03` |
| `SPECVAULT-20-REQ-04` | 解決不能時は未作成状態を表示する                                 | 必須   | `TC-04` |

## 制約

文書発見がDraftのため実データによる受入れが前提に依存する。
