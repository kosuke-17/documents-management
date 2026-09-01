# 設計: 手動確認履歴と進捗表示

```mermaid
flowchart LR
  A[設計: 手動確認履歴と進捗表示] --> B[シナリオを確認して履歴タブを開く]
  B --> C[確認時刻・範囲・ステップ結果と一覧進捗を見る]
  C --> D[境界: 履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。]
```

この図は左から右へ読み、手動確認履歴と進捗表示の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-26-DES-01` (`SPECVAULT-26-REQ-01` `SPECVAULT-26-REQ-02` `SPECVAULT-26-REQ-03` `SPECVAULT-26-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が状態と制御を担う。
- `SPECVAULT-26-DES-02` (`SPECVAULT-26-REQ-01` `SPECVAULT-26-REQ-02` `SPECVAULT-26-REQ-03` `SPECVAULT-26-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestRunHistory.tsx` が表示または補助処理を担う。
- `SPECVAULT-26-DES-03` (`SPECVAULT-26-REQ-01` `SPECVAULT-26-REQ-02` `SPECVAULT-26-REQ-03` `SPECVAULT-26-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示または補助処理を担う。

## 制御フロー

1. シナリオを確認して履歴タブを開く。
2. 現行状態と入力を評価する。
3. 確認時刻・範囲・ステップ結果と一覧進捗を見る。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。
