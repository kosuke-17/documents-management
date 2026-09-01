# Requirements: バンドルからSpecification・Project索引生成

## 要件一覧

| Requirement ID        | 要件                                                                         | 受け入れ観点        |
| --------------------- | ---------------------------------------------------------------------------- | ------------------- |
| `SPECVAULT-05-REQ-01` | 仕様本文とtestcase本文からtitle、category、tags、status、updatedAtを抽出する | メタデータ抽出      |
| `SPECVAULT-05-REQ-02` | 欠落メタデータへ安全なfallbackを適用し、UsecaseをSpecificationへ結合する     | Specification正規化 |
| `SPECVAULT-05-REQ-03` | productからProject索引を作り、文書ID一意性を検証して更新日降順に並べる       | Project・ID索引     |

## 要件関係

```mermaid
flowchart LR
  Goal["バンドルからSpecification・Project索引生成"]
  Goal --> R1["SPECVAULT-05-REQ-01<br/>メタデータ抽出"]
  Goal --> R2["SPECVAULT-05-REQ-02<br/>Specification正規化"]
  Goal --> R3["SPECVAULT-05-REQ-03<br/>Project・ID索引"]
  R1 --> A1["SPECVAULT-05-TC-01"]
  R2 --> A2["SPECVAULT-05-TC-02"]
  R3 --> A3["SPECVAULT-05-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- url、queryParams、codeRefs、sourceの投影は機能32の既知課題として扱う。
- 現行実装との差分を推測で完了扱いにしない。
