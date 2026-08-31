# Vibe Slides 開発環境の初期構築

## Feature: Vibe Slides の開発環境を構築する

開発者として、Next.js App Router + TypeScript の Vibe Slides 環境で機能開発を始めるために、依存関係を揃えて開発・検証コマンドを実行したい。

### Scenario: Next.js アプリを新しい環境でセットアップして起動する

```gherkin
Given リポジトリを取得している
And 指定された Node.js と pnpm のバージョンを利用している
When 依存関係をインストールする
And `apps/vibe-slides` の Next.js 開発サーバーを起動する
And ブラウザでトップページへアクセスする
Then Vibe Slides の初期画面が表示される
And Next.js のエラー画面は表示されない
```

### Scenario: 開発品質チェックを実行する

```gherkin
Given 依存関係のインストールが完了している
When `typecheck`、`lint`、`test`、`build` を実行する
Then すべてのチェックが成功する
```

### Scenario: 必須環境変数が不足している

```gherkin
Given 必須環境変数を設定していない
When Next.js 開発サーバーを起動する
Then 不足している環境変数を特定できるエラーが表示される
And 秘密情報の値はエラーメッセージに表示されない
```

### Scenario: 秘密情報を Git に登録しない

```gherkin
Given ローカルの .env ファイルに環境固有の値を設定している
When Git の追跡対象を確認する
Then .env ファイルは追跡対象に含まれない
And .env.example だけが設定項目のサンプルとして共有される
```
