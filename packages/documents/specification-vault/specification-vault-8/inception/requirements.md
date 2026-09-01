# Requirements: タグ絞り込みファーストビュー

## 要件一覧

| Requirement ID        | 要件                                                       | 受け入れ観点 |
| --------------------- | ---------------------------------------------------------- | ------------ |
| `SPECVAULT-08-REQ-01` | 選択projectのSpecificationから重複しないタグ一覧を生成する | タグ候補生成 |
| `SPECVAULT-08-REQ-02` | タグを選択・再選択してfilterを設定・解除する               | タグtoggle   |
| `SPECVAULT-08-REQ-03` | テキスト検索とタグfilterをAND結合し、結果件数を表示する    | 複合絞り込み |

## 要件関係

```mermaid
flowchart LR
  Goal["タグ絞り込みファーストビュー"]
  Goal --> R1["SPECVAULT-08-REQ-01<br/>タグ候補生成"]
  Goal --> R2["SPECVAULT-08-REQ-02<br/>タグtoggle"]
  Goal --> R3["SPECVAULT-08-REQ-03<br/>複合絞り込み"]
  R1 --> A1["SPECVAULT-08-TC-01"]
  R2 --> A2["SPECVAULT-08-TC-02"]
  R3 --> A3["SPECVAULT-08-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- タグ編集、階層タグ、利用頻度ランキングは扱わない。
- 現行実装との差分を推測で完了扱いにしない。
