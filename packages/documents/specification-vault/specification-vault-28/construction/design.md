# 設計: TestCaseキーボード操作

```mermaid
flowchart LR
  A[設計: TestCaseキーボード操作] --> B[ショートカットまたは上下キーを押す]
  B --> C[目的のタブ・新規ケース・一覧項目へ移動する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseキーボード操作の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## コンポーネント責務

- `SPECVAULT-28-DES-01` (`SPECVAULT-28-REQ-01` `SPECVAULT-28-REQ-02` `SPECVAULT-28-REQ-03`): `apps/specification-vault/src/testcase-vault/App.tsx` が入口と状態を担う。
- `SPECVAULT-28-DES-02` (`SPECVAULT-28-REQ-01` `SPECVAULT-28-REQ-02` `SPECVAULT-28-REQ-03`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示・変換・検証の一部を担う。

## 制御フロー

1. ショートカットまたは上下キーを押す。
2. 入力と現在状態を評価する。
3. 目的のタブ・新規ケース・一覧項目へ移動する。
4. 現行境界を明示する。

## 失敗境界

ショートカットはwindow単位で処理し、入力中はEscape以外をアプリ操作へ流さない。
