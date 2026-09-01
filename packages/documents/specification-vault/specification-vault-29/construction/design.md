# 設計: TestCaseモバイル一覧・詳細切替

```mermaid
flowchart LR
  A[設計: TestCaseモバイル一覧・詳細切替] --> B[一覧からケースを選択して詳細を開く]
  B --> C[狭い画面で一覧と詳細を往復する]
  C --> D[現行境界]
```

この図は左から右へ読み、TestCaseモバイル一覧・詳細切替の入口、主要操作、期待結果、最後に現行実装の境界を確認する。

## コンポーネント責務

- `SPECVAULT-29-DES-01` (`SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04`): `apps/specification-vault/src/testcase-vault/App.tsx` が入口と状態を担う。
- `SPECVAULT-29-DES-02` (`SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04`): `apps/specification-vault/src/testcase-vault/hooks/useIsMobile.ts` が表示・変換・検証の一部を担う。
- `SPECVAULT-29-DES-03` (`SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseDetail.tsx` が表示・変換・検証の一部を担う。
- `SPECVAULT-29-DES-04` (`SPECVAULT-29-REQ-01` `SPECVAULT-29-REQ-02` `SPECVAULT-29-REQ-03` `SPECVAULT-29-REQ-04`): `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx` が表示・変換・検証の一部を担う。

## 制御フロー

1. 一覧からケースを選択して詳細を開く。
2. 入力と現在状態を評価する。
3. 狭い画面で一覧と詳細を往復する。
4. 現行境界を明示する。

## 失敗境界

判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
