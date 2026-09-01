# 要件: TestCaseキーボード操作

```mermaid
flowchart LR
  A[要件: TestCaseキーボード操作] --> B[ショートカットまたは上下キーを押す]
  B --> C[目的のタブ・新規ケース・一覧項目へ移動する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseキーボード操作の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

| Requirement ID        | 要件                                                                         | 実装根拠                   |
| --------------------- | ---------------------------------------------------------------------------- | -------------------------- |
| `SPECVAULT-28-REQ-01` | 非入力中の`E`でGherkin、`H`で履歴、`N`で新規作成を実行する                   | `App.tsx`のkeyboard effect |
| `SPECVAULT-28-REQ-02` | 上下キーで検索後の一覧範囲内を移動する                                       | `App.tsx`の`moveSel`       |
| `SPECVAULT-28-REQ-03` | input・textarea・contentEditableではショートカットを抑止し、Escapeでblurする | `App.tsx`のtyping guard    |

## 制約

- ショートカットはwindow単位で処理し、入力中はEscape以外をアプリ操作へ流さない。
- READMEの依存順を越えて後続責務を取り込まない。
