# 設計: テストケース内容のセッション編集

```mermaid
flowchart LR
  A[設計: テストケース内容のセッション編集] --> B[タイトルまたはGherkinを編集して保存する]
  B --> C[同じセッション内の表示へ変更を反映する]
  C --> D[境界: 変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。]
```

この図は左から右へ読み、テストケース内容のセッション編集の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-24-DES-01` (`SPECVAULT-24-REQ-01` `SPECVAULT-24-REQ-02` `SPECVAULT-24-REQ-03` `SPECVAULT-24-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が状態と制御を担う。
- `SPECVAULT-24-DES-02` (`SPECVAULT-24-REQ-01` `SPECVAULT-24-REQ-02` `SPECVAULT-24-REQ-03` `SPECVAULT-24-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/GherkinEditor.tsx` が表示または補助処理を担う。
- `SPECVAULT-24-DES-03` (`SPECVAULT-24-REQ-01` `SPECVAULT-24-REQ-02` `SPECVAULT-24-REQ-03` `SPECVAULT-24-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx` が表示または補助処理を担う。

## 制御フロー

1. タイトルまたはGherkinを編集して保存する。
2. 現行状態と入力を評価する。
3. 同じセッション内の表示へ変更を反映する。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。
