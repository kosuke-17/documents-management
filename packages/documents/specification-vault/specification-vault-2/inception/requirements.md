# Requirements: 文書ID・共通ドメイン契約

## 要件一覧

| Requirement ID        | 要件                                                                             | 受け入れ観点     |
| --------------------- | -------------------------------------------------------------------------------- | ---------------- |
| `SPECVAULT-02-REQ-01` | 大文字project keyと1始まり連番から文書IDを生成し、最後のハイフンで安全に解析する | 正準ID生成・解析 |
| `SPECVAULT-02-REQ-02` | Project、Specification、TestCase、Usecaseの型を共有domain packageから参照する    | 共通型の参照     |
| `SPECVAULT-02-REQ-03` | 欠落・形式不正・重複した文書IDをロード境界で拒否する                             | ID整合性検証     |

## 要件関係

```mermaid
flowchart LR
  Goal["文書ID・共通ドメイン契約"]
  Goal --> R1["SPECVAULT-02-REQ-01<br/>正準ID生成・解析"]
  Goal --> R2["SPECVAULT-02-REQ-02<br/>共通型の参照"]
  Goal --> R3["SPECVAULT-02-REQ-03<br/>ID整合性検証"]
  R1 --> A1["SPECVAULT-02-TC-01"]
  R2 --> A2["SPECVAULT-02-TC-02"]
  R3 --> A3["SPECVAULT-02-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- 個別文書の採番UIや永続ストレージは扱わない。
- 現行実装との差分を推測で完了扱いにしない。
