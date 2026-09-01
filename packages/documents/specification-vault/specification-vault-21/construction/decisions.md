# 判断記録: プロジェクト別テストケース一覧

```mermaid
flowchart TD
  D1[境界をREADMEに合わせる] --> D2[現行コードを根拠にする]
  D2 --> D3[制約を明示する]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## `SPECVAULT-21-DEC-01`: 機能境界

- Status: Accepted
- 判断: プロジェクト別テストケース一覧だけを対象とする。
- 理由: 依存順で独立受入れするため。

## `SPECVAULT-21-DEC-02`: 実装根拠

- Status: Accepted
- 判断: `apps/specification-vault/src/testcase-vault/App.tsx`、`apps/specification-vault/src/testcase-vault/features/testcase/TestCaseList.tsx`、`apps/specification-vault/src/testcase-vault/features/testcase/gherkinParser.ts`を事実の基準とする。

## `SPECVAULT-21-DEC-03`: 制約

- Status: Accepted
- 判断: 文書発見がDraftのため現行経路では一覧が空になり得る。
