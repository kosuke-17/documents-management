# 判断記録: テストケース文書の発見・正規化

```mermaid
flowchart TD
  D1[境界をREADMEに合わせる] --> D2[現行コードを根拠にする]
  D2 --> D3[制約を明示する]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## `SPECVAULT-19-DEC-01`: 機能境界

- Status: Accepted
- 判断: テストケース文書の発見・正規化だけを対象とする。
- 理由: 依存順で独立受入れするため。

## `SPECVAULT-19-DEC-02`: 実装根拠

- Status: Accepted
- 判断: `apps/specification-vault/src/testcase-vault/loader.ts`、`apps/specification-vault/src/testcase-vault/schema.ts`を事実の基準とする。

## `SPECVAULT-19-DEC-03`: 制約

- Status: Accepted
- 判断: 旧glob経路が現行packages/documents正本と不整合でデータを発見できない。
