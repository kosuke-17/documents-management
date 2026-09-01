# User Stories: 共有デザインシステム接続

## ストーリー

1. 利用者として、共有テーマ読込を利用したい。なぜなら、共有theme.cssをアプリのglobal styleとして読み込み、CSS変数を適用できるから。
2. 利用者として、共有preset接続を利用したい。なぜなら、Tailwindのapp-* classを共有presetから解決できるから。
3. 利用者として、意味色と単一テーマを利用したい。なぜなら、Specification状態色をsemantic tokenから参照し、project別themeを持たないから。

## 利用者の流れ

```mermaid
flowchart LR
  A["共有tokens"] --> B["theme・preset"]
  B --> C["アプリUI"]
  C --> D["統一表示"]
```

この図は「共有tokens」を入力として「統一表示」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
