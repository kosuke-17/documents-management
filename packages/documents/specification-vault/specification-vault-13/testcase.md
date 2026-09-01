# フロー表示方向切替 — テストケース

- Document ID: `SPECIFICATION-VAULT-13`
- Feature ID: `SPECVAULT-13`
- Status: Review
- 更新日: 2026-09-01
- タグ: `SpecificationVault`, `フロー表示方向切替`

| Test ID              | traces                | 確認内容                                                       | 期待結果                                                       | 状態   |
| -------------------- | --------------------- | -------------------------------------------------------------- | -------------------------------------------------------------- | ------ |
| `SPECVAULT-13-TC-01` | `SPECVAULT-13-REQ-01` | horizontalとverticalを切り替える                               | horizontalとverticalを切り替える                               | 未実行 |
| `SPECVAULT-13-TC-02` | `SPECVAULT-13-REQ-02` | 選択方向をspecification-vault:flow-orientationへ保存し復元する | 選択方向をspecification-vault:flow-orientationへ保存し復元する | 未実行 |
| `SPECVAULT-13-TC-03` | `SPECVAULT-13-REQ-03` | 方向に応じ座標・寸法・エッジ方向を再計算する                   | 方向に応じ座標・寸法・エッジ方向を再計算する                   | 未実行 |

## 検証方針

現行コードを根拠にし、実行結果は検証担当が実測後に更新する。残余リスクは「保存値はブラウザローカルで端末間同期されない」。
