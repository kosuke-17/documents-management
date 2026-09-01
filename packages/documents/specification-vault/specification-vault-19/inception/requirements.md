# 要件: テストケース文書の発見・正規化

- Document ID: `SPECIFICATION-VAULT-19`
- Feature ID: `SPECVAULT-19`
- Status: Draft
- 更新日: 2026-09-01

```mermaid
flowchart TD
  R1[REQ-01 ../specifications/*/project.tsからプロジェクト定義を発見する]
  R2[REQ-02 ../testcases/*/*.tsをTestCaseへ正規化する]
  R3[REQ-03 正規化したdocumentIdの形式・欠落・重複を検証する]
  R4[REQ-04 packages/documents経路との不整合解消まで成立済みと扱わない]
  R1 --> R2
  R1 --> R3
  R1 --> R4
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

| Requirement ID        | 要件                                                           | 優先度 | Test    |
| --------------------- | -------------------------------------------------------------- | ------ | ------- |
| `SPECVAULT-19-REQ-01` | `../specifications/*/project.ts`からプロジェクト定義を発見する | 必須   | `TC-01` |
| `SPECVAULT-19-REQ-02` | `../testcases/*/*.ts`をTestCaseへ正規化する                    | 必須   | `TC-02` |
| `SPECVAULT-19-REQ-03` | 正規化したdocumentIdの形式・欠落・重複を検証する               | 必須   | `TC-03` |
| `SPECVAULT-19-REQ-04` | packages/documents経路との不整合解消まで成立済みと扱わない     | 必須   | `TC-04` |

## 制約

旧glob経路が現行packages/documents正本と不整合でデータを発見できない。
