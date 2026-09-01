# Intent: フロー表示方向切替

- Document ID: `SPECIFICATION-VAULT-13`
- Feature ID: `SPECVAULT-13`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart LR
  A[フロー表示方向切替を開始] --> B{horizontalとverticalを切り替える}
  B -->|主要経路| C[選択方向をspecification-vault:flow-orientationへ保存し復元する]
  B -->|代替・制約| D[保存値はブラウザローカルで端末間同期されない]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## 解きたい課題

フロー表示方向切替を前後機能から分離し、利用価値と失敗条件を明確にする。

## 期待する価値

- horizontalとverticalを切り替える。
- 選択方向をspecification-vault:flow-orientationへ保存し復元する。

## リスク

保存値はブラウザローカルで端末間同期されない。
