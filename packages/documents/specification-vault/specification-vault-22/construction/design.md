# 設計: テストケース検索

```mermaid
flowchart LR
  A[設計: テストケース検索] --> B[検索語を入力して候補を絞る]
  B --> C[一致するケースだけを一覧で確認する]
  C --> D[境界: 現行検索は大小文字を正規化せず、タイトルとタグの部分一致である。]
```

この図は左から右へ読み、テストケース検索の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-22-DES-01` (`SPECVAULT-22-REQ-01` `SPECVAULT-22-REQ-02` `SPECVAULT-22-REQ-03`): `apps/specification-vault/src/testcase-vault/App.tsx` が状態と制御を担う。
- `SPECVAULT-22-DES-02` (`SPECVAULT-22-REQ-01` `SPECVAULT-22-REQ-02` `SPECVAULT-22-REQ-03`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示または補助処理を担う。

## 制御フロー

1. 検索語を入力して候補を絞る。
2. 現行状態と入力を評価する。
3. 一致するケースだけを一覧で確認する。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

現行検索は大小文字を正規化せず、タイトルとタグの部分一致である。
