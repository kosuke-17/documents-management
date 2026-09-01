# テスト計画: テストケース文書の発見・正規化

```mermaid
flowchart TD
  T1[TC-01 ../specifications/*/project.tsからプロジェクト定義を発見する] --> P[未実行]
  T2[TC-02 ../testcases/*/*.tsをTestCaseへ正規化する] --> P[未実行]
  T3[TC-03 正規化したdocumentIdの形式・欠落・重複を検証する] --> P[未実行]
  T4[TC-04 packages/documents経路との不整合解消まで成立済みと扱わない] --> P[未実行]
  P --> R[検証担当が結果更新]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## テスト対応

- `SPECVAULT-19-TC-01` → `SPECVAULT-19-REQ-01`: `../specifications/*/project.ts`からプロジェクト定義を発見する。未実行。
- `SPECVAULT-19-TC-02` → `SPECVAULT-19-REQ-02`: `../testcases/*/*.ts`をTestCaseへ正規化する。未実行。
- `SPECVAULT-19-TC-03` → `SPECVAULT-19-REQ-03`: 正規化したdocumentIdの形式・欠落・重複を検証する。未実行。
- `SPECVAULT-19-TC-04` → `SPECVAULT-19-REQ-04`: packages/documents経路との不整合解消まで成立済みと扱わない。未実行。

## 実行結果

全ケース未実行。検証担当が型チェック、ビルド、ブラウザ確認後に更新する。

## 残余リスク

旧glob経路が現行packages/documents正本と不整合でデータを発見できない。

## 横断検証結果

2026-09-01に全32機能を対象として実行した。

- `pnpm documents:check`: 成功（65機能ドキュメント）
- 対象成果物の`vp check`: 成功（385ファイル、32個の`usecase.ts`）
- 必須12成果物・Mermaid・ID・更新日・trace検証: 成功（32機能、224工程Markdown）
- `pnpm typecheck`: 成功
- `pnpm test`: 成功（1ファイル、24テスト）
- `pnpm build`: 成功（2000 modules transformed）
- UI操作テスト: 未実行

ビルド成果物は約650.78 kBで、500 kBを超えるchunk警告が残る。機械検証の成功をUI受け入れ成功の代替にはしない。
