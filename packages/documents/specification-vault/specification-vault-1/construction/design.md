# 設計: AI-DLC成果物とプロダクト文書の統合可視化

```mermaid
flowchart LR
  FS[packages/documents/<product>/<product>-<number>] --> L[Document loader]
  L --> M[Feature document model]
  M --> S[specification.md]
  M --> G[gherkin.md]
  M --> T[testcase.md]
  M --> U[usecase.ts]
  M --> A[AI-DLC artifacts]
  M --> X[既存TSデータ移行]
  S --> V[SpecificationVault UI]
  G --> V
  T --> V
  U --> F[Existing FlowView]
  A --> V
  X --> M
  M --> C[CLI validation]
```

この図は、機能フォルダを入力境界にして文書を読み込み、既存TSデータを移行・正規化したうえで、4つの正本ファイルを表示へ、`usecase.ts`を既存のFlowViewへ、AI-DLC成果物を補助表示へ渡すデータの流れを示す。右下の検証CLIは表示とは独立して、保存された成果物の形式を確認する。

## 設計目標と制約

- `packages/documents` を機能ドキュメントの入力境界とし、product・連番・ファイル群を一つのモデルへ正規化する。
- 4つの正本ファイルを主画面で明確に切り替え、AI-DLC成果物は補助資料として同じ詳細画面から参照する。
- 既存 `apps/specification-vault/specifications` / `testcases` のデータとURLを維持する。
- AI-DLCのinception/construction MarkdownにはMermaidコードブロックを必須とし、検証器は少なくともコードブロックの存在と本文の対応メタデータを検査する。4つの主ファイルには要求しない。

## コンポーネントと責務

| Design ID        | traces                                             | 対象                        | 責務                                                                                           | 境界・依存              | 既存との関係                             | 変更内容                 |
| ---------------- | -------------------------------------------------- | --------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------- | ---------------------------------------- | ------------------------ |
| `CASE-01-DES-01` | `CASE-01-REQ-01` `CASE-01-REQ-02`                  | Document loader             | 機能ディレクトリの発見、命名正規化、必須ファイルの状態化                                       | Viteのglobと静的import  | 既存loaderはTSデータを担当               | 新規loaderを追加         |
| `CASE-01-DES-02` | `CASE-01-REQ-03` `CASE-01-REQ-04` `CASE-01-REQ-05` | Document model              | 4つのMarkdownとusecaseの内容を保持                                                             | raw MarkdownとTS module | Specification/TestCase型とは別の表示入力 | 新規型を追加             |
| `CASE-01-DES-03` | `CASE-01-REQ-06`                                   | Usecase adapter             | `usecase.ts` を既存FlowViewが扱える形へ変換                                                    | domainのUsecase型を利用 | FlowViewを再利用                         | adapterを追加            |
| `CASE-01-DES-04` | `CASE-01-REQ-07`                                   | Artifact viewer             | inception/construction/traceを機能単位で表示                                                   | loaderの補助資料        | 既存MarkdownViewを再利用                 | 補助資料タブを追加       |
| `CASE-01-DES-05` | `CASE-01-REQ-08` `CASE-01-REQ-09` `CASE-01-REQ-11` | AI-DLC validator / workflow | 保存先、必須ファイル、Mermaid、ID・traceを検証                                                 | Node CLI、Skill文書     | documentId検証を拡張                     | CLIと運用Skillを追加     |
| `CASE-01-DES-06` | `CASE-01-REQ-10`                                   | Compatibility boundary      | Markdownがない既存データを従来表示へフォールバック                                             | 既存loader・URL         | 既存画面を変更しすぎない                 | 表示入力の優先順位を実装 |
| `CASE-01-DES-07` | `CASE-01-REQ-12` `CASE-01-REQ-13`                  | Migration adapter           | 仕様TS・テストTSを機能フォルダの4ファイルへ変換し、仕様IDとテストのspecificationIdを対応付ける | 既存TSデータと新文書    | 移行後に旧TSを削除できる境界             | 移行CLIと比較検証を追加  |

### 実装

実装が済んだユニットについて、ファイル単位で `IMPL` を発行する。

| Impl ID | traces | ファイル | 代表 symbol |
| ------- | ------ | -------- | ----------- |

## データ・制御フロー

1. loaderが `packages/documents/*/*/` を走査する。
2. ディレクトリ名からproductと連番を抽出し、機能IDを作る。
3. 4つの正本ファイルとAI-DLC成果物をraw contentとして読み込む。
4. `specification.md` を仕様表示、`gherkin.md` と `testcase.md` を文書表示、`usecase.ts` をFlowViewへ渡す。
5. 対応する既存Specificationがある場合はリンクし、Markdownを優先表示する。
6. 欠落・不正・未完了は機能単位の状態として表示し、他機能の表示は継続する。

## 既存規約への適合

- ドメイン型は `packages/domain` からimportし、アプリ固有の重複型を作らない。
- `documentId` は既存規約どおり最後のハイフンで分割する。
- デザイン値は共有デザインシステムを利用する。
- AI-DLC成果物のIDと参照は生成JSONを手編集せず、Markdownから生成する。
- `packages/documents/<product>/<product>-<number>/` が成果物の唯一の機能単位境界になる。
- 移行時は仕様17件を基準に機能フォルダを作り、テスト15件を `specificationId` で対応するフォルダへ配置する。対応テストがない機能も `testcase.md` を作成し、未作成として記録する。

## 代替案と未決事項

- Markdownの取得は、(A) Viteのraw glob、(B) build前のJSON生成、(C) HTTP APIの3案がある。静的アプリで既存loaderとの整合がよいためAを推奨する。
- 既存データの移行は、(A) 手動変換、(B) AST/Nodeスクリプトによる機械変換、(C) 一時的な二重管理の3案がある。17件の内容欠落を比較検出できるためBを推奨する。
- 既存TypeScriptデータとMarkdownが併存する場合は、Markdownを新しい正本、TypeScriptを互換フォールバックとする。
- Mermaidの完全な構文解析は依存追加が大きいため、初期版ではコードブロック存在・空でないこと・対象見出しとの同居を検証する。
