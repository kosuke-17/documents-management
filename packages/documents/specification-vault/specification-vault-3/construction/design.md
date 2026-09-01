# Design: 共有デザインシステム接続

## 責務

SpecificationとTestCaseを単一のライトグラスデザインシステムへ接続し、見た目と意味色の正を共有する。

## 現行実装の根拠

- `packages/design-system/src/tokens.ts`
- `packages/design-system/src/theme.css`
- `packages/design-system/src/preset.ts`
- `packages/design-system/src/semantic.ts`
- `apps/specification-vault/src/styles.css`
- `apps/specification-vault/tailwind.config.ts`
- `apps/specification-vault/src/constants.ts`

## データと制御の流れ

```mermaid
flowchart LR
  A["共有tokens"] --> B["theme・preset"]
  B --> C["アプリUI"]
  C --> D["統一表示"]
```

この図は「共有tokens」を入力として「統一表示」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: 共有tokens
- 主要処理: theme・preset、アプリUI
- 出力: 統一表示
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
