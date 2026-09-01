# Design: packages/documents文書バンドル読込

## 責務

packages/documentsの機能ディレクトリから主文書とUsecaseを発見し、機能単位のバンドルとして扱う。

## 現行実装の根拠

- `apps/specification-vault/src/documents.ts`
- `scripts/validate-document-bundles.mjs`

## データと制御の流れ

```mermaid
flowchart LR
  A["packages/documents"] --> B["glob読込"]
  B --> C["FeatureDocument"]
  C --> D["欠落診断"]
```

この図は「packages/documents」を入力として「欠落診断」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: packages/documents
- 主要処理: glob読込、FeatureDocument
- 出力: 欠落診断
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
