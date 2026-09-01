# 統合Webアプリ基盤

- Document ID: `SPECIFICATION-VAULT-1`
- Feature ID: `SPECVAULT-01`
- Status: Review

更新日: 2026-09-01

## 単一エントリーポイントとアプリ振り分け

### 目的

Specification VaultとTestCase Vaultを、1つのWebアプリとして同じ起動・ビルド・配信経路から利用できるようにする。ブラウザのpathnameだけを境界として、表示すべきアプリを決定する。

### 機能要件

1. `SPECVAULT-01-REQ-01` Webアプリはroot要素へReactをmountし、`BrowserRouter`の内側で`AppRouter`を描画する。
2. `SPECVAULT-01-REQ-02` pathnameが`/testcase`または`/testcase/`から始まる場合、`TestCaseApp`を表示する。
3. `SPECVAULT-01-REQ-03` `SPECVAULT-01-REQ-02`に該当しないpathnameでは、`SpecificationApp`を表示する。
4. `SPECVAULT-01-REQ-04` workspaceの`dev`、`build`、`preview`は単一の`specification-vault`アプリを扱い、開発・プレビューはhost `127.0.0.1`、port `5173`を厳格に使用する。

### 受け入れ条件

- [ ] root要素にReactアプリがmountされ、ルーター配下で`AppRouter`が動作する。
- [ ] `/testcase`とその配下では`TestCaseApp`が選択される。
- [ ] `/testcase`系以外のpathnameでは`SpecificationApp`が選択される。
- [ ] workspaceの起動・ビルド・プレビューが、別々のWebアプリではなく単一アプリを対象にする。
- [ ] 開発・プレビューの待受先が`127.0.0.1:5173`で固定される。

### 非スコープ

- `SpecificationApp`内部の一覧、検索、本文、フロー、レスポンシブ表示
- `TestCaseApp`内部の一覧、Gherkin編集、チェック、履歴
- domain型、documentId規約、design-system、onboardingなどの共通基盤
- `packages/documents`の探索、変換、検証
- 認証、権限、データ永続化、サーバーサイドルーティング
- 各アプリを別portまたは別配信物へ分割する構成

### 実装根拠

- `apps/specification-vault/src/main.tsx`: rootへのmount、`BrowserRouter`、`AppRouter`
- `apps/specification-vault/src/AppRouter.tsx`: pathnameによる2アプリの振り分け
- `apps/specification-vault/package.json`: `dev`、`build`、`preview`スクリプトとport設定
- `apps/specification-vault/vite.config.ts`: React pluginを持つ単一Vite+設定

### 完了条件

`SPECVAULT-01-TC-01`〜`SPECVAULT-01-TC-04`が要件を欠けなく追跡し、型チェックとビルドが成功すること。ルーティングの自動テストが未整備であるため、振る舞いの実行確認が残る間はStatusをReviewとする。
