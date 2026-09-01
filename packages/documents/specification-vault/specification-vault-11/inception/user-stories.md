# User Stories: 関連ドキュメントタブ閲覧

## ストーリー

1. 利用者として、関連文書タブを利用したい。なぜなら、仕様・Gherkin・TestCase・Flow・AI-DLCのタブを表示しURLと同期できるから。
2. 利用者として、欠落表示を利用したい。なぜなら、存在しない関連文書は空白にせず未作成状態を明示できるから。
3. 利用者として、nested AI-DLC閲覧を利用したい。なぜなら、inception・construction配下の全Markdownを安定した名称と順序で選択表示できるから。
4. 利用者として、traceability閲覧を利用したい。なぜなら、traceability.generated.jsonを読込・表示し、追跡欠落を確認できるから。

## 利用者の流れ

```mermaid
flowchart LR
  A["FeatureDocument"] --> B["関連文書選択"]
  B --> C["文書renderer"]
  C --> D["不足・追跡確認"]
```

この図は「FeatureDocument」を入力として「不足・追跡確認」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 完了の見え方

利用者が前提知識なしに対象操作を再現でき、成功・未作成・不正入力を区別できる。
