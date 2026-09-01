# Requirements: 仕様書正準ディープリンク

## 要件一覧

| Requirement ID        | 要件                                                                     | 受け入れ観点 |
| --------------------- | ------------------------------------------------------------------------ | ------------ |
| `SPECVAULT-09-REQ-01` | documentIdを解析して/specification/:projectKey/:sequenceを生成する       | 正準URL生成  |
| `SPECVAULT-09-REQ-02` | URLからdocumentIdとcontent・gherkin・testcase・flow・aidlcタブを復元する | route復元    |
| `SPECVAULT-09-REQ-03` | 別projectの直リンクではprojectを自動切替し、不明文書は安全な画面へ戻す   | 直リンク境界 |
| `SPECVAULT-09-REQ-04` | タブ切替を履歴へ反映し、contentだけはbase URLとする                      | タブ履歴     |

## 要件関係

```mermaid
flowchart LR
  Goal["仕様書正準ディープリンク"]
  Goal --> R1["SPECVAULT-09-REQ-01<br/>正準URL生成"]
  Goal --> R2["SPECVAULT-09-REQ-02<br/>route復元"]
  Goal --> R3["SPECVAULT-09-REQ-03<br/>直リンク境界"]
  Goal --> R4["SPECVAULT-09-REQ-04<br/>タブ履歴"]
  R1 --> A1["SPECVAULT-09-TC-01"]
  R2 --> A2["SPECVAULT-09-TC-02"]
  R3 --> A3["SPECVAULT-09-TC-03"]
  R4 --> A4["SPECVAULT-09-TC-04"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- TestCase側の正準routeと相互リンクは機能20・31で扱う。
- 現行実装との差分を推測で完了扱いにしない。
