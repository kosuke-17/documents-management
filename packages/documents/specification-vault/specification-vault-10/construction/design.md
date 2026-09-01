# Design: Markdown仕様本文閲覧

## 責務

仕様本文を読みやすい構造へ変換し、要件・表・コード・受け入れ条件を一画面で確認できるようにする。

## 現行実装の根拠

- `apps/specification-vault/src/features/markdown/MarkdownView.tsx`
- `apps/specification-vault/src/features/specification/SpecificationDetail.tsx`

## データと制御の流れ

```mermaid
flowchart LR
  A["Markdown本文"] --> B["section・block解析"]
  B --> C["専用renderer"]
  C --> D["閲覧UI"]
```

この図は「Markdown本文」を入力として「閲覧UI」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: Markdown本文
- 主要処理: section・block解析、専用renderer
- 出力: 閲覧UI
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
