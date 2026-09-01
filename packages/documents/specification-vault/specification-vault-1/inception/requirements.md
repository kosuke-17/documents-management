# 要件: 統合Webアプリ基盤

- Document ID: `SPECIFICATION-VAULT-1`
- Feature ID: `SPECVAULT-01`
- Status: Review
- 更新日: 2026-09-01

```mermaid
flowchart TD
  R1[REQ-01 React mountとBrowserRouter]
  R1 --> R2[REQ-02 testcase系をTestCaseAppへ]
  R1 --> R3[REQ-03 それ以外をSpecificationAppへ]
  R4[REQ-04 単一workspaceでdev build preview]
  R4 --> R1
```

## 図の読み方

下から上、次に左右の分岐として読む。まず`REQ-04`の単一workspaceがWebアプリの実行単位を作り、その上で`REQ-01`がReactとBrowserRouterを初期化する。pathname取得後は、`REQ-02`のTestCase側と`REQ-03`のSpecification側へ排他的に分岐する。

| Requirement ID        | 要件                                                                                                            | 優先度 | 実装根拠                                                                           | 受け入れ確認 |
| --------------------- | --------------------------------------------------------------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------- | ------------ |
| `SPECVAULT-01-REQ-01` | root要素へReactをmountし、`BrowserRouter`内で`AppRouter`を描画する                                              | 必須   | `apps/specification-vault/src/main.tsx`                                            | `TC-01`      |
| `SPECVAULT-01-REQ-02` | `/testcase`または`/testcase/`配下で`TestCaseApp`を表示する                                                      | 必須   | `apps/specification-vault/src/AppRouter.tsx`                                       | `TC-02`      |
| `SPECVAULT-01-REQ-03` | testcase系以外のpathnameで`SpecificationApp`を表示する                                                          | 必須   | `apps/specification-vault/src/AppRouter.tsx`                                       | `TC-03`      |
| `SPECVAULT-01-REQ-04` | 単一workspaceの`dev`、`build`、`preview`で同じWebアプリを扱い、dev/previewは`127.0.0.1:5173`をstrict portで使う | 必須   | `apps/specification-vault/package.json`, `apps/specification-vault/vite.config.ts` | `TC-04`      |

## 制約

- pathname判定は完全一致の`/testcase`と前方一致の`/testcase/`を組み合わせ、`/testcases`などを誤分類しない。
- 履歴APIを使うクライアントルーティングは`BrowserRouter`を前提とする。
- `build`はTypeScript project buildの成功後にVite+ buildを行う。
- dev/previewはport競合時に別portへ逃がさず、`--strictPort`で失敗させる。
- Vite+設定はReact pluginを読み込む単一設定とする。

## 非スコープ

- `SpecificationApp`と`TestCaseApp`の内部状態・画面・データ操作
- domain型、design-system、onboarding、document loaderの仕様
- ホスティング環境側のSPA fallback設定
- 複数エントリーポイント、複数port、独立デプロイ
