# User Stories: Markdown仕様本文閲覧

## ストーリー

1. 利用者として、Markdown要素描画を利用したい。なぜなら、見出し、段落、箇条書き、表、inline strong・code、code blockを描画できるから。
2. 利用者として、Gherkin表示を利用したい。なぜなら、gherkin code blockを専用panelとkeyword highlightで表示できるから。
3. 利用者として、section操作を利用したい。なぜなら、H2単位にsection分割し、個別または一括で展開・折り畳みできるから。
4. 利用者として、閲覧状態初期化を利用したい。なぜなら、文書切替時に開閉状態を概要sectionへ初期化できるから。

## 利用者の流れ

```mermaid
flowchart LR
  A["Markdown本文"] --> B["section・block解析"]
  B --> C["専用renderer"]
  C --> D["閲覧UI"]
```

この図は「Markdown本文」を入力として「閲覧UI」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
