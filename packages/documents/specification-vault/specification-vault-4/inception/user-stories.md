# User Stories: packages/documents文書バンドル読込

## ストーリー

1. 利用者として、成果物発見を利用したい。なぜなら、packages/documents直下のfeatureごとにMarkdownとusecase.tsをeager loadできるから。
2. 利用者として、バンドル集約を利用したい。なぜなら、product・feature・末尾連番から文書IDを導出して同一バンドルへ集約できるから。
3. 利用者として、欠落診断を利用したい。なぜなら、specification、gherkin、testcase、usecaseの欠落をerrorsへ記録できるから。

## 利用者の流れ

```mermaid
flowchart LR
  A["packages/documents"] --> B["glob読込"]
  B --> C["FeatureDocument"]
  C --> D["欠落診断"]
```

この図は「packages/documents」を入力として「欠落診断」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
