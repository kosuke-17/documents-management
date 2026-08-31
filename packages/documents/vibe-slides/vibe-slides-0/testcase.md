# Vibe Slides 開発環境の初期構築

| Test Case ID    | Requirement ID   | 検証内容                         | 手順                                                                                 | 期待結果                                                | Status |
| --------------- | ---------------- | -------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------- | ------ |
| `VIBE-00-TC-01` | `VIBE-00-REQ-01` | Next.js アプリの構成を確認する   | `apps/vibe-slides` の App Router、TypeScript、`next.config`、標準 scripts を確認する | Next.js アプリとして必要な構成が揃っている              | 成功   |
| `VIBE-00-TC-02` | `VIBE-00-REQ-02` | クリーン環境で依存関係を再現する | Node.js と pnpm を指定バージョンに合わせ、lockfile から install する                 | lockfile と指定バージョンに基づき依存関係が解決される   | 成功   |
| `VIBE-00-TC-03` | `VIBE-00-REQ-03` | Next.js 開発サーバーを起動する   | `pnpm --filter vibe-slides dev` を実行してトップページへアクセスする                 | Vibe Slides の初期画面が表示される                      | 成功   |
| `VIBE-00-TC-04` | `VIBE-00-REQ-04` | 品質チェックを一括実行する       | `typecheck`、`lint`、`test`、`build` を実行する                                      | すべて終了コード 0 で完了する                           | 成功   |
| `VIBE-00-TC-05` | `VIBE-00-REQ-05` | 環境変数の不足を検出する         | 必須環境変数を設定せずに Next.js を起動する                                          | 不足項目を示す安全なエラーが表示される                  | 成功   |
| `VIBE-00-TC-06` | `VIBE-00-REQ-05` | 秘密情報の追跡を防止する         | `.env.local` を作成して `git status` と ignore 設定を確認する                        | `.env.local` は未追跡のままで、サンプルだけが共有される | 成功   |
| `VIBE-00-TC-07` | `VIBE-00-REQ-06` | セットアップ手順を再現する       | README の Next.js セットアップ手順を上から順に実行する                               | 追加の口頭説明なしで環境構築を完了できる                | 成功   |

## 実行結果

| Verification ID  | 実行日     | コマンド・確認                                      | 結果                                                                      |
| ---------------- | ---------- | --------------------------------------------------- | ------------------------------------------------------------------------- |
| `VIBE-00-VER-01` | 2026-09-01 | Node.js `24.20.0`で`pnpm install --frozen-lockfile` | 成功。lockfileから再現                                                    |
| `VIBE-00-VER-02` | 2026-09-01 | `pnpm check`                                        | 成功。typecheck、lint、4 tests、Next.js build                             |
| `VIBE-00-VER-03` | 2026-09-01 | `pnpm --filter vibe-slides dev` + `GET /`           | HTTP 200。`Vibe Slides`、`Foundation 00`を確認                            |
| `VIBE-00-VER-04` | 2026-09-01 | 環境変数unit tests                                  | 4件成功。値をerrorへ露出しないことを確認                                  |
| `VIBE-00-VER-05` | 2026-09-01 | `git check-ignore`                                  | `.env.local`と`.vibe-slides/`をignore、`.env.example`を共有対象として確認 |

## 補足

- 実行ホストのNode.js 25はEOLだったため、公式Node.js 24.20.0を一時ディレクトリへ展開して最終検証した。
- pnpmが`nx`と`unrs-resolver`の任意build scriptを無効化している状態でも、全品質commandは成功したためallowlistへ追加していない。
