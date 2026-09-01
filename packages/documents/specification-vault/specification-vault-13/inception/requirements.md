# 要件: フロー表示方向切替

- Document ID: `SPECIFICATION-VAULT-13`
- Feature ID: `SPECVAULT-13`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart TD
  R1[REQ-01 horizontalとverticalを切り替える]
  R2[REQ-02 選択方向をspecification-vault:flow-orientationへ保存し復元する]
  R3[REQ-03 方向に応じ座標・寸法・エッジ方向を再計算する]
  R1 --> R2
  R1 --> R3
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

| Requirement ID        | 要件                                                           | 優先度 | Test    |
| --------------------- | -------------------------------------------------------------- | ------ | ------- |
| `SPECVAULT-13-REQ-01` | horizontalとverticalを切り替える                               | 必須   | `TC-01` |
| `SPECVAULT-13-REQ-02` | 選択方向をspecification-vault:flow-orientationへ保存し復元する | 必須   | `TC-02` |
| `SPECVAULT-13-REQ-03` | 方向に応じ座標・寸法・エッジ方向を再計算する                   | 必須   | `TC-03` |

## 制約

保存値はブラウザローカルで端末間同期されない。
