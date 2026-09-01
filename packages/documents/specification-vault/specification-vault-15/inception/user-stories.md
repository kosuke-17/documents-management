# ユーザーストーリー: フローノードのセッション編集

```mermaid
flowchart LR
  A[フローノードのセッション編集を開始] --> B{編集モードで種類とラベルを指定してノード追加する}
  B -->|主要経路| C[ラベル・説明・screen URL・画像URLを更新する]
  B -->|代替・制約| D[保存UIに見えても再読込で編集が失われる]
  C --> E[利用結果を確認]
  D --> E
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

## `SPECVAULT-15-STORY-01`: 主要経路を利用する

- traces: `SPECVAULT-15-REQ-01` `SPECVAULT-15-REQ-02` `SPECVAULT-15-REQ-03` `SPECVAULT-15-REQ-04`
- 利用者: 仕様またはテストを確認する利用者
- 価値: 編集モードで種類とラベルを指定してノード追加する、ラベル・説明・screen URL・画像URLを更新する。

## `SPECVAULT-15-STORY-02`: 制約を理解する

- traces: `SPECVAULT-15-REQ-01` `SPECVAULT-15-REQ-02` `SPECVAULT-15-REQ-03` `SPECVAULT-15-REQ-04`
- 利用者: 受け入れ担当者
- 価値: 保存UIに見えても再読込で編集が失われることを事前に判断できる。
