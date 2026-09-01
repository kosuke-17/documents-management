# ユーザーストーリー: フロー表示方向切替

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

## `SPECVAULT-13-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-13-REQ-01` `SPECVAULT-13-REQ-02` `SPECVAULT-13-REQ-03`
- 利用者: 仕様またはテストを確認する利用者
- 価値: horizontalとverticalを切り替える、選択方向をspecification-vault:flow-orientationへ保存し復元する。

## `SPECVAULT-13-STORY-02`: 制約を理解する

- traces: `SPECVAULT-13-REQ-01` `SPECVAULT-13-REQ-02` `SPECVAULT-13-REQ-03`
- 利用者: 受け入れ担当者
- 価値: 保存値はブラウザローカルで端末間同期されないことを事前に判断できる。
