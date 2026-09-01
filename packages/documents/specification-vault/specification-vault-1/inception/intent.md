# Intent: 統合Webアプリ基盤

- Document ID: `SPECIFICATION-VAULT-1`
- Feature ID: `SPECVAULT-01`
- Status: Review
- 更新日: 2026-09-01
- Change key: `unified-web-app-shell`

```mermaid
flowchart LR
  A[単一Webアプリを起動] --> B[rootへReactをmount]
  B --> C[BrowserRouterでpathnameを取得]
  C --> D{testcase系か}
  D -->|はい| E[TestCaseApp]
  D -->|いいえ| F[SpecificationApp]
  E --> G[同じ配信物で利用]
  F --> G
```

## 図の読み方

左から右へ読む。起動とReact mountは両アプリで共通し、pathname判定だけが分岐点になる。`/testcase`とその配下は上側の`TestCaseApp`へ進み、それ以外は下側の`SpecificationApp`へ進む。どちらも同じビルド成果物とportから提供される。

## 解きたい課題

Specification VaultとTestCase Vaultが別々の起動・配信単位になると、利用者は入口を使い分け、開発者は設定を重複管理しなければならない。さらにpathnameの所有境界が曖昧だと、同じURLで異なるアプリが競合する。

## 期待する価値

- 1つのURL起点と1つのworkspace操作で両アプリを利用できる。
- `/testcase`という明確なpathname境界で表示アプリを予測できる。
- 開発・ビルド・プレビューの設定重複を避けられる。

## 成功条件

- rootへのmountからアプリ選択までの責務が`main.tsx`と`AppRouter.tsx`で明確に分離される。
- `SPECVAULT-01-REQ-01`〜`04`が`SPECVAULT-01-TC-01`〜`04`へ1対1で追跡できる。
- `dev`、`build`、`preview`が同じ`specification-vault` workspaceを対象にする。

## 非スコープ

各アプリ内部の機能、domain/design/document loadingなどの共通基盤、認証、永続化、サーバーサイドルーティングは扱わない。
