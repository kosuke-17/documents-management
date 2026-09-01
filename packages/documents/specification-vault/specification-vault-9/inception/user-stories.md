# User Stories: 仕様書正準ディープリンク

## ストーリー

1. 利用者として、正準URL生成を利用したい。なぜなら、documentIdを解析して/specification/:projectKey/:sequenceを生成できるから。
2. 利用者として、route復元を利用したい。なぜなら、URLからdocumentIdとcontent・gherkin・testcase・flow・aidlcタブを復元できるから。
3. 利用者として、直リンク境界を利用したい。なぜなら、別projectの直リンクではprojectを自動切替し、不明文書は安全な画面へ戻すから。
4. 利用者として、タブ履歴を利用したい。なぜなら、タブ切替を履歴へ反映し、contentだけはbase URLとできるから。

## 利用者の流れ

```mermaid
flowchart LR
  A["documentId"] --> B["parseDocumentId"]
  B --> C["正準URL"]
  C --> D["仕様書・タブ復元"]
```

この図は「documentId」を入力として「仕様書・タブ復元」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
