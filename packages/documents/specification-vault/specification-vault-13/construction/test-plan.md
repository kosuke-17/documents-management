# テスト計画: フロー表示方向切替

```mermaid
flowchart TD
  T1[TC-01 horizontalとverticalを切り替える] --> P[未実行]
  T2[TC-02 選択方向をspecification-vault:flow-orientationへ保存し復元する] --> P[未実行]
  T3[TC-03 方向に応じ座標・寸法・エッジ方向を再計算する] --> P[未実行]
  P --> R[検証担当が結果更新]
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## テスト対応

- `SPECVAULT-13-TC-01` → `SPECVAULT-13-REQ-01`: horizontalとverticalを切り替える。未実行。
- `SPECVAULT-13-TC-02` → `SPECVAULT-13-REQ-02`: 選択方向をspecification-vault:flow-orientationへ保存し復元する。未実行。
- `SPECVAULT-13-TC-03` → `SPECVAULT-13-REQ-03`: 方向に応じ座標・寸法・エッジ方向を再計算する。未実行。

## 実行結果

全ケース未実行。検証担当が型チェック、ビルド、ブラウザ確認後に更新する。

## 残余リスク

保存値はブラウザローカルで端末間同期されない。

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
