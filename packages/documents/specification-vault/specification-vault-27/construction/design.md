# 設計: 新規テストケースのセッション作成

```mermaid
flowchart LR
  A[設計: 新規テストケースのセッション作成] --> B[新規テストケースを作成する]
  B --> C[テンプレート入りの詳細画面をすぐ編集する]
  C --> D[境界: 作成物は再読込で消える。暫定IDはSpecification側の採番済み番号を参照できず、ファイル保存時に正式採番が必要である。]
```

この図は左から右へ読み、新規テストケースのセッション作成の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-27-DES-01` (`SPECVAULT-27-REQ-01` `SPECVAULT-27-REQ-02` `SPECVAULT-27-REQ-03` `SPECVAULT-27-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が状態と制御を担う。
- `SPECVAULT-27-DES-02` (`SPECVAULT-27-REQ-01` `SPECVAULT-27-REQ-02` `SPECVAULT-27-REQ-03` `SPECVAULT-27-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示または補助処理を担う。

## 制御フロー

1. 新規テストケースを作成する。
2. 現行状態と入力を評価する。
3. テンプレート入りの詳細画面をすぐ編集する。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

作成物は再読込で消える。暫定IDはSpecification側の採番済み番号を参照できず、ファイル保存時に正式採番が必要である。
