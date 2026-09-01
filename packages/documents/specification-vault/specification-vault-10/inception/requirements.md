# Requirements: Markdown仕様本文閲覧

## 要件一覧

| Requirement ID        | 要件                                                                  | 受け入れ観点     |
| --------------------- | --------------------------------------------------------------------- | ---------------- |
| `SPECVAULT-10-REQ-01` | 見出し、段落、箇条書き、表、inline strong・code、code blockを描画する | Markdown要素描画 |
| `SPECVAULT-10-REQ-02` | gherkin code blockを専用panelとkeyword highlightで表示する            | Gherkin表示      |
| `SPECVAULT-10-REQ-03` | H2単位にsection分割し、個別または一括で展開・折り畳みできる           | section操作      |
| `SPECVAULT-10-REQ-04` | 文書切替時に開閉状態を概要sectionへ初期化する                         | 閲覧状態初期化   |

## 要件関係

```mermaid
flowchart LR
  Goal["Markdown仕様本文閲覧"]
  Goal --> R1["SPECVAULT-10-REQ-01<br/>Markdown要素描画"]
  Goal --> R2["SPECVAULT-10-REQ-02<br/>Gherkin表示"]
  Goal --> R3["SPECVAULT-10-REQ-03<br/>section操作"]
  Goal --> R4["SPECVAULT-10-REQ-04<br/>閲覧状態初期化"]
  R1 --> A1["SPECVAULT-10-TC-01"]
  R2 --> A2["SPECVAULT-10-TC-02"]
  R3 --> A3["SPECVAULT-10-TC-03"]
  R4 --> A4["SPECVAULT-10-TC-04"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- 完全なCommonMark互換、HTML埋め込み、外部pluginは扱わない。
- 現行実装との差分を推測で完了扱いにしない。
