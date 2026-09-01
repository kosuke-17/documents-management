# 設計: プロジェクト別テストケース一覧

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/testcase-vault/App.tsx]
  CONTROL --> VIEW[apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[文書発見がDraftのため現行経路では一覧が空になり得る]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-21-DES-01`: `apps/specification-vault/src/testcase-vault/App.tsx`が主要制御を担う。
- `SPECVAULT-21-DES-02`: `apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx`が表示・補助を担う。
- `SPECVAULT-21-DES-03`: `apps/specification-vault/src/testcase-vault/features/testcase/gherkinParser.ts`が表示・補助を担う。

## 制御フロー

1. 選択projectIdのテストケースだけを一覧表示する。
2. タイトル・タグ入口・未実行/実行中/完了状態を表示する。
3. 項目選択で正準詳細URLを開く。
4. 0件時に別プロジェクトの項目を混在させない。

## 失敗条件

文書発見がDraftのため現行経路では一覧が空になり得る。
