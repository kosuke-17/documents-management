# テスト計画: AI-DLC成果物とプロダクト文書の統合可視化

```mermaid
flowchart TD
  T1[既存回帰] --> T2[loader fixture]
  T2 --> T3[Markdown表示]
  T2 --> T4[Usecase表示]
  T2 --> T5[AI-DLC validator]
  T5 --> T6[生成運用 dry-run]
  T2 --> T8[17仕様・15テスト移行比較]
  T3 --> T7[統合UI回帰]
  T4 --> T7
  T5 --> T7
```

この図は、テストの実施順を表す。最初に既存挙動を固定し、文書ローダーを確認してから、Markdown表示・Usecase表示・AI-DLC検証・既存17仕様/15テストの移行比較を個別に検証する。最後に統合UI回帰で、各部品が同じ画面で成立することを確認する。

| Test ID           | traces                                             | ユニット       | 確認対象                   | 種別     | 代表ケース                         | 実行方法                       | 期待結果                             | 未カバーのリスク         | 状態   |
| ----------------- | -------------------------------------------------- | -------------- | -------------------------- | -------- | ---------------------------------- | ------------------------------ | ------------------------------------ | ------------------------ | ------ |
| `CASE-01-TEST-01` | `CASE-01-REQ-10`                                   | 既存回帰確認   | 既存仕様・テスト・URL      | 回帰     | Auroraと既存documentId             | `tsc -b` / `vp build` / ID検証 | 既存挙動が維持される                 | 実ブラウザの全画面       | 完了   |
| `CASE-01-TEST-02` | `CASE-01-REQ-01` `CASE-01-REQ-02`                  | 文書ローダー   | 機能発見と命名             | 単体     | `okamu-agent-1`、欠落、重複        | loader fixture                 | 正規化でき、異常を機能単位で報告する | Vite環境差               | 未実行 |
| `CASE-01-TEST-03` | `CASE-01-REQ-03` `CASE-01-REQ-04` `CASE-01-REQ-05` | Markdownビュー | 3つのMarkdown表示          | UI       | 見出し・Gherkin・Mermaid           | コンポーネントテスト           | 内容とコードブロックが読める         | 複雑なMarkdown構文       | 未実行 |
| `CASE-01-TEST-04` | `CASE-01-REQ-06`                                   | Usecaseビュー  | usecaseとFlowView          | 型/UI    | ノード、edge、空配列               | `tsc -b` + UI確認              | 既存フローが表示される               | 大規模グラフの性能       | 未実行 |
| `CASE-01-TEST-05` | `CASE-01-REQ-07`                                   | AI-DLC成果物   | inception/construction参照 | UI       | 代表文書と未完了文書               | UI確認                         | 同じ機能画面から参照できる           | 長文スクロール           | 未実行 |
| `CASE-01-TEST-06` | `CASE-01-REQ-08` `CASE-01-REQ-11`                  | validator      | JSON・ID・Mermaid          | 異常系   | JSON不正、ID重複、Mermaid欠落      | validator fixture              | 明示的な検証エラーになる             | Mermaid意味内容の妥当性  | 未実行 |
| `CASE-01-TEST-07` | `CASE-01-REQ-09`                                   | 生成運用       | 保存先と4ファイル生成      | CLI      | product/number衝突、dry-run        | Skill手順 + CLI                | 上書きせず正しい場所へ生成する       | AIの内容品質             | 未実行 |
| `CASE-01-TEST-08` | `CASE-01-REQ-10`                                   | 統合回帰       | 旧データと新文書の併存     | E2E      | Markdownあり/なし                  | `vp build` + E2E               | 両方の表示が成立する                 | ディープリンクの網羅     | 未実行 |
| `CASE-01-TEST-09` | `CASE-01-REQ-12`                                   | 文書ローダー   | 仕様17件の移行             | 移行比較 | documentId・本文・Gherkin・usecase | 移行CLI + 比較スクリプト       | 17機能が欠落なく生成される           | Mermaidの意味品質        | 未実行 |
| `CASE-01-TEST-10` | `CASE-01-REQ-13`                                   | 文書ローダー   | テスト15件の対応付け       | 移行比較 | specificationIdとtestcase.md       | 対応表検証                     | 15件が正しい仕様機能へ統合される     | 対応仕様なしの将来データ | 未実行 |

## 実行結果

| Ver ID           | traces            | 実行日     | コマンド                                        | 結果                           |
| ---------------- | ----------------- | ---------- | ----------------------------------------------- | ------------------------------ |
| `CASE-01-VER-01` | `CASE-01-TEST-01` | 2026-08-31 | `tsc -b apps/specification-vault/tsconfig.json` | 成功                           |
| `CASE-01-VER-02` | `CASE-01-TEST-01` | 2026-08-31 | `vp build .`（apps/specification-vault）        | 成功。1759 modules transformed |
| `CASE-01-VER-03` | `CASE-01-TEST-01` | 2026-08-31 | `node scripts/assign-document-ids.mjs --verify` | 成功。32件すべて一意・形式正常 |
| `CASE-01-VER-04` | `CASE-01-TEST-01` | 2026-08-31 | `git diff --check`                              | 成功                           |

Unit 1の検証は、次の4つを連続して実行した。型チェックでコンパイル互換性、ビルドでViteの本番入口、ID検証で既存ドキュメントの識別子、diff checkで変更の基本的な破損がないことを確認した。

## 既存挙動の比較方法

- 新機能の導入前後で `tsc -b`、`vp build`、documentId検証を実行する。
- 既存URL `/specification/...` と `/testcase/...` が同じアプリで解決することを確認する。
- Markdownがない既存Specificationは、従来のTypeScript `content` / `usecases` と同じ表示になることを比較する。

## 自動化できない確認

- Mermaid図が読者にとって本文を本当にわかりやすく説明しているかは人が確認する。
- AIが生成した仕様・設計・テストの内容妥当性は、IDや形式の検証だけでは保証できない。
