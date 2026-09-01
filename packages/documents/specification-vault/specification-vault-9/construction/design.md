# Design: 仕様書正準ディープリンク

## 責務

documentIdを正準URLへ変換し、仕様書と各タブを直接開いて共有できるようにする。

## 現行実装の根拠

- `apps/specification-vault/src/App.tsx`
- `packages/domain/src/documentId.ts`
- `apps/specification-vault/src/AppRouter.tsx`

## データと制御の流れ

```mermaid
flowchart LR
  A["documentId"] --> B["parseDocumentId"]
  B --> C["正準URL"]
  C --> D["仕様書・タブ復元"]
```

この図は「documentId」を入力として「仕様書・タブ復元」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: documentId
- 主要処理: parseDocumentId、正準URL
- 出力: 仕様書・タブ復元
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
