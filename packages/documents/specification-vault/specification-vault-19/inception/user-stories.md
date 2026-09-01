# ユーザーストーリー: テストケース文書の発見・正規化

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

## `SPECVAULT-19-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-19-REQ-01` `SPECVAULT-19-REQ-02` `SPECVAULT-19-REQ-03` `SPECVAULT-19-REQ-04`
- 利用者: 仕様またはテストを確認する利用者
- 価値: `../specifications/*/project.ts`からプロジェクト定義を発見し、`../testcases/*/*.ts`をTestCaseへ正規化する。

## `SPECVAULT-19-STORY-02`: 制約を理解する

- traces: `SPECVAULT-19-REQ-01` `SPECVAULT-19-REQ-02` `SPECVAULT-19-REQ-03` `SPECVAULT-19-REQ-04`
- 利用者: 受け入れ担当者
- 価値: 旧glob経路が現行packages/documents正本と不整合でデータを発見できないことを事前に判断できる。
