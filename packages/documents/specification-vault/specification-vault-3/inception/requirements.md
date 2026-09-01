# Requirements: 共有デザインシステム接続

## 要件一覧

| Requirement ID        | 要件                                                                    | 受け入れ観点       |
| --------------------- | ----------------------------------------------------------------------- | ------------------ |
| `SPECVAULT-03-REQ-01` | 共有theme.cssをアプリのglobal styleとして読み込み、CSS変数を適用する    | 共有テーマ読込     |
| `SPECVAULT-03-REQ-02` | Tailwindのapp-* classを共有presetから解決する                           | 共有preset接続     |
| `SPECVAULT-03-REQ-03` | Specification状態色をsemantic tokenから参照し、project別themeを持たない | 意味色と単一テーマ |

## 要件関係

```mermaid
flowchart LR
  Goal["共有デザインシステム接続"]
  Goal --> R1["SPECVAULT-03-REQ-01<br/>共有テーマ読込"]
  Goal --> R2["SPECVAULT-03-REQ-02<br/>共有preset接続"]
  Goal --> R3["SPECVAULT-03-REQ-03<br/>意味色と単一テーマ"]
  R1 --> A1["SPECVAULT-03-TC-01"]
  R2 --> A2["SPECVAULT-03-TC-02"]
  R3 --> A3["SPECVAULT-03-TC-03"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- 新しいテーマ、project別token、ブランド別skinは扱わない。
- 現行実装との差分を推測で完了扱いにしない。
