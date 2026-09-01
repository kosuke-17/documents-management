# テスト計画: Specificationオンボーディング

```mermaid
flowchart TD
  T1[TC-01 概要・プロジェクト・検索・一覧・設定を順に案内する] --> P[未実行]
  T2[TC-02 data-tour属性で案内対象を特定する] --> P[未実行]
  T3[TC-03 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する] --> P[未実行]
  P --> R[検証担当が結果更新]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## テスト対応

- `SPECVAULT-18-TC-01` → `SPECVAULT-18-REQ-01`: 概要・プロジェクト・検索・一覧・設定を順に案内する。未実行。
- `SPECVAULT-18-TC-02` → `SPECVAULT-18-REQ-02`: data-tour属性で案内対象を特定する。未実行。
- `SPECVAULT-18-TC-03` → `SPECVAULT-18-REQ-03`: 完了をspecification-vault:onboarding:v1へ保存し設定から再実行する。未実行。

## 実行結果

全ケース未実行。検証担当が型チェック、ビルド、ブラウザ確認後に更新する。

## 残余リスク

data-tour対象の変更や非表示で案内先を失う可能性がある。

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
