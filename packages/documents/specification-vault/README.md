# SpecificationVault 機能対応表

SpecificationVault 全体を、責務と成否を独立して確認できる32機能へ分解する。
各機能の成果物は `specification-vault-<number>` に置き、前提機能から依存順に1機能ずつ追加する。

## 機能の依存関係

```mermaid
flowchart LR
  subgraph Foundation[共通基盤]
    direction LR
    F1["1. 統合Webアプリ基盤"] --> F2["2. 文書ID・共通ドメイン契約"]
    F1 --> F3["3. 共有デザインシステム接続"]
    F2 --> F4["4. packages/documents<br/>文書バンドル読込"]
    F4 --> F5["5. Specification・Project<br/>索引生成"]
  end

  subgraph Specification[Specificationの探索・閲覧・編集]
    direction LR
    F5 --> F6["6. プロジェクト別<br/>仕様書一覧"]
    F6 --> F7["7. 仕様書テキスト検索"]
    F7 --> F8["8. タグ絞り込み<br/>ファーストビュー"]
    F2 --> F9["9. 仕様書正準<br/>ディープリンク"]
    F5 --> F9
    F3 --> F10["10. Markdown<br/>仕様本文閲覧"]
    F6 --> F10
    F9 --> F10
    F4 --> F11["11. 関連ドキュメント<br/>タブ閲覧"]
    F10 --> F11
    F5 --> F12["12. ユースケース<br/>フロー閲覧"]
    F9 --> F12
    F12 --> F13["13. フロー表示方向切替"]
    F12 --> F14["14. フローノード<br/>詳細閲覧"]
    F14 --> F15["15. フローノードの<br/>セッション編集"]
    F15 --> F16["16. フロー接続の<br/>セッション編集"]
    F3 --> F17["17. Specification<br/>モバイル一覧・詳細切替"]
    F6 --> F17
    F9 --> F17
    F10 --> F17
    F7 --> F18["18. Specification<br/>オンボーディング"]
    F8 --> F18
    F17 --> F18
  end

  subgraph TestCase[TestCaseの探索・編集・実行]
    direction LR
    F2 --> F19["19. テストケース文書の<br/>発見・正規化"]
    F4 --> F19
    F19 --> F20["20. テストケース<br/>正準ルーティング"]
    F19 --> F21["21. プロジェクト別<br/>テストケース一覧"]
    F21 --> F22["22. テストケース検索"]
    F19 --> F23["23. Gherkin<br/>構造化プレビュー"]
    F20 --> F23
    F23 --> F24["24. テストケース内容の<br/>セッション編集"]
    F23 --> F25["25. シナリオ単位の<br/>手動確認"]
    F25 --> F26["26. 手動確認履歴と<br/>進捗表示"]
    F20 --> F27["27. 新規テストケースの<br/>セッション作成"]
    F21 --> F27
    F22 --> F28["28. TestCase<br/>キーボード操作"]
    F23 --> F28
    F27 --> F28
    F3 --> F29["29. TestCase<br/>モバイル一覧・詳細切替"]
    F20 --> F29
    F21 --> F29
    F23 --> F29
    F22 --> F30["30. TestCase<br/>オンボーディング"]
    F27 --> F30
    F29 --> F30
  end

  subgraph Integration[文書間連携と運用品質]
    direction LR
    F9 --> F31["31. Specificationと<br/>TestCaseの相互リンク"]
    F19 --> F31
    F20 --> F31
    F4 --> F32["32. 文書整合性・<br/>障害可視化"]
    F5 --> F32
    F11 --> F32
    F19 --> F32
    F20 --> F32
    F31 --> F32
  end

  classDef review fill:#fef3c7,stroke:#d97706,color:#78350f
  classDef partial fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  classDef draft fill:#f4f4f5,stroke:#a1a1aa,color:#3f3f46
  class F1,F2,F3,F4,F5,F6,F7,F8,F9,F10,F12,F13,F14,F15,F16,F17,F18,F20,F21,F22,F23,F24,F25,F26,F27,F28,F29,F30 review
  class F31 partial
  class F11,F19,F32 draft
```

矢印は「先に成立させる機能」から「その機能を利用する機能」へ向く。共通基盤を先に固定し、Specification系とTestCase系をそれぞれ積み上げた後、相互リンクと横断的な障害可視化で統合する。

## 成果物との対応

| 番号 | Document ID              | 機能                                       | 状態    | 成果物                                              |
| ---: | ------------------------ | ------------------------------------------ | ------- | --------------------------------------------------- |
|    1 | `SPECIFICATION-VAULT-1`  | 統合Webアプリ基盤                          | Review  | [specification-vault-1](./specification-vault-1/)   |
|    2 | `SPECIFICATION-VAULT-2`  | 文書ID・共通ドメイン契約                   | Review  | [specification-vault-2](./specification-vault-2/)   |
|    3 | `SPECIFICATION-VAULT-3`  | 共有デザインシステム接続                   | Review  | [specification-vault-3](./specification-vault-3/)   |
|    4 | `SPECIFICATION-VAULT-4`  | packages/documents文書バンドル読込         | Review  | [specification-vault-4](./specification-vault-4/)   |
|    5 | `SPECIFICATION-VAULT-5`  | バンドルからSpecification・Project索引生成 | Review  | [specification-vault-5](./specification-vault-5/)   |
|    6 | `SPECIFICATION-VAULT-6`  | プロジェクト別仕様書一覧                   | Review  | [specification-vault-6](./specification-vault-6/)   |
|    7 | `SPECIFICATION-VAULT-7`  | 仕様書テキスト検索                         | Review  | [specification-vault-7](./specification-vault-7/)   |
|    8 | `SPECIFICATION-VAULT-8`  | タグ絞り込みファーストビュー               | Review  | [specification-vault-8](./specification-vault-8/)   |
|    9 | `SPECIFICATION-VAULT-9`  | 仕様書正準ディープリンク                   | Review  | [specification-vault-9](./specification-vault-9/)   |
|   10 | `SPECIFICATION-VAULT-10` | Markdown仕様本文閲覧                       | Review  | [specification-vault-10](./specification-vault-10/) |
|   11 | `SPECIFICATION-VAULT-11` | 関連ドキュメントタブ閲覧                   | Draft   | [specification-vault-11](./specification-vault-11/) |
|   12 | `SPECIFICATION-VAULT-12` | ユースケースフロー閲覧                     | Review  | [specification-vault-12](./specification-vault-12/) |
|   13 | `SPECIFICATION-VAULT-13` | フロー表示方向切替                         | Review  | [specification-vault-13](./specification-vault-13/) |
|   14 | `SPECIFICATION-VAULT-14` | フローノード詳細閲覧                       | Review  | [specification-vault-14](./specification-vault-14/) |
|   15 | `SPECIFICATION-VAULT-15` | フローノードのセッション編集               | Review  | [specification-vault-15](./specification-vault-15/) |
|   16 | `SPECIFICATION-VAULT-16` | フロー接続のセッション編集                 | Review  | [specification-vault-16](./specification-vault-16/) |
|   17 | `SPECIFICATION-VAULT-17` | Specificationモバイル一覧・詳細切替        | Review  | [specification-vault-17](./specification-vault-17/) |
|   18 | `SPECIFICATION-VAULT-18` | Specificationオンボーディング              | Review  | [specification-vault-18](./specification-vault-18/) |
|   19 | `SPECIFICATION-VAULT-19` | テストケース文書の発見・正規化             | Draft   | [specification-vault-19](./specification-vault-19/) |
|   20 | `SPECIFICATION-VAULT-20` | テストケース正準ルーティング               | Review  | [specification-vault-20](./specification-vault-20/) |
|   21 | `SPECIFICATION-VAULT-21` | プロジェクト別テストケース一覧             | Review  | [specification-vault-21](./specification-vault-21/) |
|   22 | `SPECIFICATION-VAULT-22` | テストケース検索                           | Review  | [specification-vault-22](./specification-vault-22/) |
|   23 | `SPECIFICATION-VAULT-23` | Gherkin構造化プレビュー                    | Review  | [specification-vault-23](./specification-vault-23/) |
|   24 | `SPECIFICATION-VAULT-24` | テストケース内容のセッション編集           | Review  | [specification-vault-24](./specification-vault-24/) |
|   25 | `SPECIFICATION-VAULT-25` | シナリオ単位の手動確認                     | Review  | [specification-vault-25](./specification-vault-25/) |
|   26 | `SPECIFICATION-VAULT-26` | 手動確認履歴と進捗表示                     | Review  | [specification-vault-26](./specification-vault-26/) |
|   27 | `SPECIFICATION-VAULT-27` | 新規テストケースのセッション作成           | Review  | [specification-vault-27](./specification-vault-27/) |
|   28 | `SPECIFICATION-VAULT-28` | TestCaseキーボード操作                     | Review  | [specification-vault-28](./specification-vault-28/) |
|   29 | `SPECIFICATION-VAULT-29` | TestCaseモバイル一覧・詳細切替             | Review  | [specification-vault-29](./specification-vault-29/) |
|   30 | `SPECIFICATION-VAULT-30` | TestCaseオンボーディング                   | Review  | [specification-vault-30](./specification-vault-30/) |
|   31 | `SPECIFICATION-VAULT-31` | SpecificationとTestCaseの相互リンク        | Partial | [specification-vault-31](./specification-vault-31/) |
|   32 | `SPECIFICATION-VAULT-32` | 文書整合性・障害可視化                     | Draft   | [specification-vault-32](./specification-vault-32/) |

`Review` は現行実装を根拠に成果物を作成し、受け入れ結果を確認中の状態を表す。`Partial` は実装経路の一部が不整合、`Draft` は主要要件が未達の状態を表す。

## 既知の横断課題

画面URL・クエリパラメータ、コード参照、検証コミットの表示部品と型は存在するが、現在の `packages/documents` ローダーは `url` / `queryParams` / `codeRefs` / `source` を `Specification` へ投影していない。そのため画面から到達できず、独立した完了機能には数えない。`specification-vault-32` でローダー欠落を検出・可視化する対象として扱う。

根拠となる現行実装は `apps/specification-vault/src/loader.ts`、`apps/specification-vault/src/schema.ts`、`apps/specification-vault/src/features/specification/ScreenInfo.tsx`、`apps/specification-vault/src/features/specification/SpecificationDetail.tsx` にある。
