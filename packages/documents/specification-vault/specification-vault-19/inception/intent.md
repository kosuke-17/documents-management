# Intent: テストケース文書の発見・正規化

- Document ID: `SPECIFICATION-VAULT-19`
- Feature ID: `SPECVAULT-19`
- Status: Draft
- 更新日: 2026-09-01

```mermaid
flowchart LR
  A[テストケース文書の発見・正規化を開始] --> B{../specifications/*/project.tsからプロジェクト定義を発見する}
  B -->|主要経路| C[../testcases/*/*.tsをTestCaseへ正規化する]
  B -->|代替・制約| D[旧glob経路が現行packages/documents正本と不整合でデータを発見できない]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 解きたい課題

テストケース文書の発見・正規化を前後機能から分離し、利用価値と失敗条件を明確にする。

## 期待する価値

- loaderからの相対glob `../specifications/*/project.ts` でプロジェクト定義を発見する。
- loaderからの相対glob `../testcases/*/*.ts` でTestCaseを正規化する。

## リスク

旧glob経路が現行packages/documents正本と不整合でデータを発見できない。
