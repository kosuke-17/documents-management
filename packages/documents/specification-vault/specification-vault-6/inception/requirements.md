# Requirements: プロジェクト別仕様書一覧

## 要件一覧

| Requirement ID        | 要件                                                          | 受け入れ観点   |
| --------------------- | ------------------------------------------------------------- | -------------- |
| `SPECVAULT-06-REQ-01` | 選択中projectに属するSpecificationだけを一覧へ表示する        | project別一覧  |
| `SPECVAULT-06-REQ-02` | 一覧項目にtitleとstatusを示し、documentIdで選択状態を識別する | 一覧項目と選択 |
| `SPECVAULT-06-REQ-03` | project切替時に一覧条件と選択URLを安全にリセットする          | project切替    |

## 要件関係

```mermaid
flowchart LR
  Goal["プロジェクト別仕様書一覧"]
  Goal --> R1["SPECVAULT-06-REQ-01<br/>project別一覧"]
  Goal --> R2["SPECVAULT-06-REQ-02<br/>一覧項目と選択"]
  Goal --> R3["SPECVAULT-06-REQ-03<br/>project切替"]
  R1 --> A1["SPECVAULT-06-TC-01"]
  R2 --> A2["SPECVAULT-06-TC-02"]
  R3 --> A3["SPECVAULT-06-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- 本文検索とタグ絞り込みは機能7・8で扱う。
- 現行実装との差分を推測で完了扱いにしない。
