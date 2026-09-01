# Requirements: 仕様書テキスト検索

## 要件一覧

| Requirement ID        | 要件                                                          | 受け入れ観点 |
| --------------------- | ------------------------------------------------------------- | ------------ |
| `SPECVAULT-07-REQ-01` | 検索語をtrimし、先頭#を除去して小文字へ正規化する             | 検索語正規化 |
| `SPECVAULT-07-REQ-02` | title、category、tagsのいずれかに一致する仕様書だけを表示する | 複数属性検索 |
| `SPECVAULT-07-REQ-03` | project切替時に検索語を消去し、該当なし状態を明示する         | 検索状態管理 |

## 要件関係

```mermaid
flowchart LR
  Goal["仕様書テキスト検索"]
  Goal --> R1["SPECVAULT-07-REQ-01<br/>検索語正規化"]
  Goal --> R2["SPECVAULT-07-REQ-02<br/>複数属性検索"]
  Goal --> R3["SPECVAULT-07-REQ-03<br/>検索状態管理"]
  R1 --> A1["SPECVAULT-07-TC-01"]
  R2 --> A2["SPECVAULT-07-TC-02"]
  R3 --> A3["SPECVAULT-07-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- 全文検索index、曖昧検索、サーバー検索は扱わない。
- 現行実装との差分を推測で完了扱いにしない。
