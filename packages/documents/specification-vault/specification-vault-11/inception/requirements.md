# Requirements: 関連ドキュメントタブ閲覧

## 要件一覧

| Requirement ID        | 要件                                                                      | 受け入れ観点      |
| --------------------- | ------------------------------------------------------------------------- | ----------------- |
| `SPECVAULT-11-REQ-01` | 仕様・Gherkin・TestCase・Flow・AI-DLCのタブを表示しURLと同期する          | 関連文書タブ      |
| `SPECVAULT-11-REQ-02` | 存在しない関連文書は空白にせず未作成状態を明示する                        | 欠落表示          |
| `SPECVAULT-11-REQ-03` | inception・construction配下の全Markdownを安定した名称と順序で選択表示する | nested AI-DLC閲覧 |
| `SPECVAULT-11-REQ-04` | traceability.generated.jsonを読込・表示し、追跡欠落を確認できる           | traceability閲覧  |

## 要件関係

```mermaid
flowchart LR
  Goal["関連ドキュメントタブ閲覧"]
  Goal --> R1["SPECVAULT-11-REQ-01<br/>関連文書タブ"]
  Goal --> R2["SPECVAULT-11-REQ-02<br/>欠落表示"]
  Goal --> R3["SPECVAULT-11-REQ-03<br/>nested AI-DLC閲覧"]
  Goal --> R4["SPECVAULT-11-REQ-04<br/>traceability閲覧"]
  R1 --> A1["SPECVAULT-11-TC-01"]
  R2 --> A2["SPECVAULT-11-TC-02"]
  R3 --> A3["SPECVAULT-11-TC-03"]
  R4 --> A4["SPECVAULT-11-TC-04"]
```

この図は機能目的から各Requirementへ分解し、それぞれを一対一のTest Caseで確認する関係を示す。RequirementやTest Caseを追加するときは対応する矢印も更新する。

## 制約

- ブラウザ上での成果物編集やJSON再生成は扱わない。
- 現行実装との差分を推測で完了扱いにしない。
