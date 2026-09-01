# ユーザーストーリー: 統合Webアプリ基盤

```mermaid
flowchart LR
  ROOT[ブラウザで統合アプリを開く] --> ROUTER[React rootとBrowserRouter]
  ROUTER --> ST1[STORY-01 Specification入口]
  ROUTER --> ST2[STORY-02 TestCase入口]
  ST1 --> HOST[単一host :5173]
  ST2 --> HOST
```

この図は、共通のReact rootとBrowserRouterを入口にし、URLに応じて2つのアプリへ分岐しながら、開発・ビルド・プレビューは同じWebアプリとして提供する利用者の流れを示す。

## `SPECVAULT-01-STORY-01`: Specification入口を開く

- traces: `SPECVAULT-01-REQ-01` `SPECVAULT-01-REQ-03` `SPECVAULT-01-REQ-04`
- 利用者: 仕様を確認する利用者
- 価値: 統合Webアプリの通常URLを開き、SpecificationAppへ到達したい。
- 受け入れ基準:
  - React rootがBrowserRouter配下へアプリをmountする。
  - `/testcase`配下ではないURLでSpecificationAppが選択される。
  - 開発・ビルド・プレビューが単一アプリの設定で提供される。

## `SPECVAULT-01-STORY-02`: TestCase入口を開く

- traces: `SPECVAULT-01-REQ-01` `SPECVAULT-01-REQ-02` `SPECVAULT-01-REQ-04`
- 利用者: テストケースを確認する利用者
- 価値: 統合Webアプリの`/testcase`配下を開き、TestCaseAppへ到達したい。
- 受け入れ基準:
  - React rootがBrowserRouter配下へアプリをmountする。
  - `/testcase`および`/testcase/`から始まるURLでTestCaseAppが選択される。
  - Specification入口と同じ開発サーバー・ビルド・プレビューを利用する。
