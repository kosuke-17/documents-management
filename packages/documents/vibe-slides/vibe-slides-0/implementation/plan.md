# 実装計画: Vibe Slides 開発環境の初期構築

- Feature: `vibe-slides-0`
- Plan ID: `VIBE-00-PLAN-01`
- Status: 完了
- Depends on: なし

## 目的

Vibe Slidesの後続機能が同じNode.js、package manager、検証コマンド、環境変数契約を使って開発できる再現可能な基盤を作る。

## 依存関係

```mermaid
flowchart LR
  Repo[既存リポジトリ] --> Runtime[Node / pnpm固定]
  Runtime --> Workspace[Next.js / Nx workspace]
  Workspace --> Commands[dev / check / test / build]
  Commands --> Ready[後続機能を開始可能]
```

この図は、バージョン固定からworkspace構築、共通コマンドの検証へ進む順序を示す。後続機能が独自の起動方法を追加しないよう、この機能の完了後に1番以降へ進む。

## 変更対象

| 順序 | 想定パス                                       | 責務                                  |
| ---- | ---------------------------------------------- | ------------------------------------- |
| 1    | `package.json`                                 | workspace共通commandとpackage manager |
| 2    | `pnpm-workspace.yaml` / `nx.json`              | monorepo境界とtask定義                |
| 3    | `.node-version` / `.npmrc`                     | runtimeとinstall挙動の固定            |
| 4    | `apps/vibe-slides/.env.example` / `.gitignore` | 環境変数契約と秘密情報保護            |
| 5    | `README.md`                                    | setupとtroubleshooting                |
| 6    | `apps/vibe-slides/`                            | Next.jsの最小起動確認                 |

## 実装順序

1. 現在のroot、archive、未追跡変更を確認してbaselineを記録する。
2. Node.jsとpnpmのversionを、採用するNext.jsの公式対応範囲内で固定する。
3. pnpm workspaceとNxの最小構成を作り、app/package境界を定義する。
4. Next.jsの最小画面と共通`dev`・`typecheck`・`lint`・`test`・`build` commandを作る。
5. `.env.example`、起動時validation、`.gitignore`を追加する。
6. clean install相当の手順と全品質commandを検証し、READMEへ記録する。

## 実装ルール

- `latest`へ無条件追従せず、lockfileとruntime versionを固定する。
- 秘密値を`.env.example`、ログ、エラーメッセージへ書かない。
- 旧Vite試作は削除せず`archived/`へ退避する。
- Vibe Slidesの機能実装をこの基盤タスクへ混ぜない。

## 完了条件

- [x] `VIBE-00-TC-01`から`VIBE-00-TC-07`を実行した。
- [x] READMEだけで新規setupを再現できる。
- [x] typecheck、lint、test、production buildが成功した。
- [x] `.env`と`.vibe-slides/`がGit管理対象外になった。

## 実装結果

- Next.js 16.3.3、React 19.2.8、Tailwind CSS 4.3.3を`apps/vibe-slides`へ固定した。
- pnpm 10.24.0 workspaceとNx 23.1.2の共通targetを追加した。
- Valibotでlocal authoring用環境変数を検証し、秘密値をerrorへ含めない契約をテストした。
- 旧Vite試作を`archived/vite-spike-2026-08-31/`へ退避した。
