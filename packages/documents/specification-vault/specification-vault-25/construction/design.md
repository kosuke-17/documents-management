# 設計: シナリオ単位の手動確認

```mermaid
flowchart LR
  A[設計: シナリオ単位の手動確認] --> B[シナリオのチェックを操作する]
  B --> C[手動確認済み状態をプレビューへ反映する]
  C --> D[境界: これは自動テスト実行ではない。利用者のクリックにより全ステップを手動でpass扱いにする確認機能である。]
```

この図は左から右へ読み、シナリオ単位の手動確認の入口、主要操作、利用者が得る結果、現行実装上の境界を順に示す。

## コンポーネント責務

- `SPECVAULT-25-DES-01` (`SPECVAULT-25-REQ-01` `SPECVAULT-25-REQ-02` `SPECVAULT-25-REQ-03` `SPECVAULT-25-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が状態と制御を担う。
- `SPECVAULT-25-DES-02` (`SPECVAULT-25-REQ-01` `SPECVAULT-25-REQ-02` `SPECVAULT-25-REQ-03` `SPECVAULT-25-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/GherkinEditor.tsx` が表示または補助処理を担う。
- `SPECVAULT-25-DES-03` (`SPECVAULT-25-REQ-01` `SPECVAULT-25-REQ-02` `SPECVAULT-25-REQ-03` `SPECVAULT-25-REQ-04`): `apps/specification-vault/src/testcase-vault/constants.ts` が表示または補助処理を担う。

## 制御フロー

1. シナリオのチェックを操作する。
2. 現行状態と入力を評価する。
3. 手動確認済み状態をプレビューへ反映する。
4. 境界条件を利用者または検証記録へ残す。

## 失敗境界

これは自動テスト実行ではない。利用者のクリックにより全ステップを手動でpass扱いにする確認機能である。
