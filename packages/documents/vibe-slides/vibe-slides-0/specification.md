# Vibe Slides 開発環境の初期構築

- Document ID: `VIBE-SLIDES-0`
- PoC feature: `VIBE-00`
- Status: Implemented
- Implemented: 2026-09-01

## 目的

Vibe Slides の機能開発を開始できる Next.js のローカル開発環境を構築する。Next.js App Router と TypeScript を基盤にし、後続のスライド表示、デッキ管理、Storybook、Studio 機能が同じ実行手順と依存関係を利用できる状態を作る。

## 技術構成

- Next.js（App Router）
- React と TypeScript
- pnpm workspace の `apps/vibe-slides` アプリ
- `.env.example` を起点にした環境変数管理
- `dev`、`typecheck`、`lint`、`test`、`build` の標準スクリプト

## 機能要件

1. `VIBE-00-REQ-01` `apps/vibe-slides` を Next.js App Router + TypeScript アプリとして構成する
2. `VIBE-00-REQ-02` リポジトリを取得した開発者が、指定された Node.js と pnpm で依存関係を再現できる
3. `VIBE-00-REQ-03` `pnpm --filter vibe-slides dev` で開発サーバーを起動し、トップページをブラウザで表示できる
4. `VIBE-00-REQ-04` TypeScript、Lint、テスト、Production build を同じ環境から実行できる
5. `VIBE-00-REQ-05` 環境変数は `.env.example` から設定でき、秘密情報をリポジトリへ保存しない
6. `VIBE-00-REQ-06` 開発環境のセットアップ手順とトラブルシューティングを README に記載する

## 受け入れ条件

- [x] `apps/vibe-slides` が Next.js App Router + TypeScript で起動する
- [x] 新しい開発者が README の手順だけでセットアップできる
- [x] 開発サーバーが起動し、Vibe Slides の初期画面が表示される
- [x] 型チェック、Lint、テスト、Production build が成功する
- [x] 必須環境変数が不足している場合、起動時に原因が分かるメッセージを表示する
- [x] `.env` などの秘密情報が Git 管理対象になっていない

## 非スコープ

スライドの表示・編集機能、デザインシステムの詳細なコンポーネント実装、デプロイ先の構築は扱わない。

## 完了条件

環境構築後に後続の `VIBE-01` 以降の機能を同じ Next.js 開発・検証コマンドで追加できること。
