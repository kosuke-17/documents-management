# 設計: テストケース文書の発見・正規化

```mermaid
flowchart LR
  INPUT[依存機能] --> CONTROL[apps/specification-vault/src/testcase-vault/loader.ts]
  CONTROL --> VIEW[apps/specification-vault/src/testcase-vault/schema.ts]
  VIEW --> RESULT[利用結果]
  CONTROL --> RISK[旧glob経路が現行packages/documents正本と不整合でデータを発見できない]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 責務

- `SPECVAULT-19-DES-01`: `apps/specification-vault/src/testcase-vault/loader.ts`が主要制御を担う。
- `SPECVAULT-19-DES-02`: `apps/specification-vault/src/testcase-vault/schema.ts`が表示・補助を担う。

## 制御フロー

1. loaderからの相対glob `../specifications/*/project.ts` でプロジェクト定義を発見する。
2. loaderからの相対glob `../testcases/*/*.ts` でTestCaseを正規化する。
3. 正規化したdocumentIdの形式・欠落・重複を検証する。
4. packages/documents経路との不整合解消まで成立済みと扱わない。

## 失敗条件

旧glob経路が現行packages/documents正本と不整合でデータを発見できない。
