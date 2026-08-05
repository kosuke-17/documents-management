# 企画: 仕様を書き始めるまでの導線（Authoring Onboarding）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-05 |
| テーマ | 最初の1本の Spec を書き上げるまでの導線整備 |
| 想定規模 | M（Phase 1 単体は S、Phase 1〜4 を含めて M） |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

SpecVault は「読む側」の体験（一覧・検索・詳細・フロー・Gherkin）はよく作り込まれている一方、「書く側」——新しいプロジェクトや Spec を増やす体験——は、ドキュメントとコードを突き合わせると実際には**壊れている・矛盾している・沈黙している**の三重苦にある。以下、根拠付きで分解する。

### 1-1. 唯一の「書き方説明」である README.md が、必須フィールドを説明していない

`README.md`（37〜46行目）の「仕様書を追加する」節は、`specs/<product-id>/` に TS ファイルを置けば `import.meta.glob` が自動で拾う、という到達点だけを説明する。

> 型は `apps/docs-vault/src/schema.ts` / `src/types.ts` を参照。

としか書かれておらず、`schema.ts` を実際に読む前提になっている。だが `schema.ts`（91〜98行目）の `SpecFile.documentId` は必須フィールドで、コメントにこうある。

> 新規作成時は `node scripts/assign-document-ids.mjs --next <projectId>` で次の空き番号を取得する。

この「採番コマンドを叩かないと必須フィールドが埋まらない」という手順は、README.md のどこにも出てこない。手で `documentId: "MYAPP-1"` と決め打ちで書くと、既存ファイルと衝突した場合に `assertUniqueDocumentIds`（`packages/domain/src/documentId.ts` 66〜93行目、`apps/docs-vault/src/loader.ts` 56行目でロード時に必ず呼ばれる）が例外を投げて **アプリ全体が起動しなくなる**。真っ白な画面でエラーを見て初めて「採番コマンドがあったのか」と気づく設計になっている。

### 1-2. 唯一の自動生成手段（`/extract-spec`）が、現行スキーマに対して実際に壊れている

`.claude/skills/discover-screens` → `.claude/skills/extract-spec` は、コードベースから Spec を自動生成する強力なパイプラインとして存在する。しかし中身を読むと、**Artifact 版（単一 `spec-manager.jsx` 時代）のデータ形を前提にしたまま**で、現行の `apps/*` + `packages/domain` 構成に追随していない。

- `.claude/skills/extract-spec/scripts/extract-spec-workflow.js` の `SPEC_SCHEMA`（20〜99行目）は必須項目に `id` / `productId` を要求し、現行の必須フィールドである `documentId`（`DocumentBase.documentType` を含む）を一切知らない。生成された Spec オブジェクトをそのまま `specs/` に置いても、`documentId` が無いため TypeScript の型チェック（`余剰プロパティ/必須プロパティ不足`）で弾かれる。
- 同ファイルの `PRODUCT_SCHEMA`（101〜157行目）は `tokens`（`bg` / `accent` / `nodeStart` など19個の色トークン）を必須にしている。しかし CLAUDE.md 冒頭が明記する通り「旧 `ProductTokens` / `product.tokens` は存在しない」——`ProjectFile`（`schema.ts` 114〜124行目）は `id` / `name` / `description` / `icon` の4つしか持たない。むしろ `scripts/strip-project-tokens.mjs` は、この `tokens` が残った `project.ts` を機械的に除去するための「移行補助スクリプト」として既に存在する。extract-spec は、その除去対象そのものを新規生成し続ける。
- Phase 1 のプロンプト（同ファイル 174〜183行目）は「Aurora: dark purple」「Forge: dark green terminal」「Lumis: light enterprise blue」という、廃止済みのプロダクト別テーマ設計をそのまま AI に指示している。
- Phase 3「Assemble」のプロンプト（同ファイル 264〜296行目）は、生成物を `data.ts` への単一パッチとして組み立てさせ、`content` を「バックティックはエスケープせよ」という**通常のテンプレートリテラル**として書かせる。これは CLAUDE.md が明記する必須ルール「コードブロックを含む文字列は配列 `.join("\n")` 形式で書く」（`ってはいけないこと` ではなく `絶対に守ること` の 2 番）に真っ向から反する。現行の 1 ファイル1スペックの構成（`specs/<projectId>/<screen-id>.ts`）とも一致しない。
- 同プロンプトはさらに `types.ts` の `ProductId` Union 型を更新させようとする（295〜296行目: `export type ProductId = "aurora" | "forge" | "lumis" | "${productId}";`）。しかし現行の `apps/docs-vault/src/types.ts`（1〜8行目）は、この Union 型を**意図的に廃止した**とコメントしている。

  > 旧 `ProductId` union は loader 側で `as ProductId` とキャストされており、型安全性を提供していなかった。

  `types.ts` を検索しても `ProductId` は 1 箇所（この廃止コメント自体）にしか現れない（確認済み: `grep -rn "ProductId" apps/docs-vault/src` は `types.ts` の 1 ファイルのみヒットし、実体の型定義は存在しない）。
- `.claude/skills/extract-spec/SKILL.md`（64〜65, 168, 172, 176行目）と `.claude/skills/HOWTO-spec-extraction.md`（85〜92行目）、`.claude/skills/README.md`（34, 54行目）も、同じ誤り（`apps/specvault/specs/` という存在しないパス、`ProductId` 型更新手順、`data.ts` への追記）を踏襲している。ディレクトリの実体は `apps/docs-vault/`（`ls apps/` で確認済み。`apps/specvault` は存在しない）であり、パッケージ名 `specvault`（`apps/docs-vault/package.json` の `name` フィールド）と混同したまま放置されている。
- 対照的に `.claude/skills/extract-testcases/SKILL.md` は現行パス（`apps/docs-vault/specs/`）・現行 `ProjectFile`（`tokens` を含めない）を正しく参照しており、**壊れているのは extract-spec 系だけ**である（`extract-testcases` は本企画で修正不要）。

まとめると、「AI に仕様化を任せる」という最も夢のある導線は、実際に叩くと型エラーで止まるか、CLAUDE.md の禁止パターン（テンプレートリテラル直書き）を再生産するかのどちらかになる。ドキュメント上は「強力な生成スキル」として存在するが、実態は現行アーキテクチャへの移行が漏れた**負の遺産**である。

### 1-3. `documentId` を持たない・Spec が0件のプロジェクトに対して、アプリが何も教えてくれない

`apps/docs-vault/src/features/spec/SpecList.tsx`（262〜266行目）は、一覧が0件のとき常に同じ文言を出す。

```tsx
{specs.length === 0 && (
  <div style={{ padding: "12px 8px", fontSize: 12, color: c.faint }}>
    該当する仕様書がありません
  </div>
)}
```

これは「検索・タグで絞り込んだ結果が0件」と「そのプロジェクトに Spec が1件も無い（＝これから書く人）」を区別しない。同様に `apps/docs-vault/src/features/spec/FirstView.tsx`（52〜54行目）も

```tsx
<p className="mt-6 font-mono text-xs text-app-dim">
  {filteredCount} 件の仕様書 - 左のリストから選択してください
</p>
```

と表示するだけで、「0 件の仕様書 - 左のリストから選択してください」という、選択しようにも選択対象が無い矛盾した文言になる。新しい `project.ts` だけを置いて「動作確認をしよう」と `pnpm dev` した瞬間に迎えるのがこの画面であり、次に何をすればいいかの手がかりが一切無い。

### 1-4. 既存のオンボーディング機構は「読む」導線専用で、「書く」導線には触れていない

`packages/onboarding`（`OnboardingProvider.tsx` / `Spotlight.tsx` / `OnboardingSettings.tsx`）は、スポットライト型のツアーをすでに実装済みで、`apps/docs-vault/src/onboarding.ts` の `docsTourSteps`（6〜35行目）として使われている。ステップは「プロジェクトを選ぶ」「仕様書を検索」「仕様書を開く」「ツアーの再生」の4つで、すべて**既にある Spec を閲覧する**ための説明である。「Spec を追加する」ことに触れるステップは1つも無い。

これは本企画が新規に持ち込む懸念ではなく、「土台としてすでに何が用意されているか」を確認した結果である——ツアー機構そのものは流用できる資産として存在するが、今回追加する「書く」ガイダンスをこの仕組みに無理に統合する必然性は無い（3章で判断根拠を述べる）。

### 1-5. ノード座標重複・DAG崩れを機械的に検出する手段が無い

CLAUDE.md の「デバッグTips」は「同じ `x, y` 座標を持つノードがないか確認」「フロー図にループエッジを追加する」の回避を書き手の注意力に委ねている。実際、`apps/docs-vault/src/features/flow/FlowCanvas.tsx` の `layoutNodes()`（14行目〜）を確認したが、座標重複や閉路を検知して警告する処理は無い（`grep -n "duplicate\|x ===" FlowCanvas.tsx` はヒットなし）。初めてフローを書く人がこの禁止事項を破っても、ビルドも起動も通ってしまい、フロー図が重なって表示された時点で初めて気づく。

### 1-6. `documentId` を欠いた生成例は `extract-testcases` 側にも波及している（参考情報）

本企画のスコープ外だが、`.claude/skills/extract-testcases/SKILL.md`（156〜166行目）の `TestCaseFile` 生成例も `documentId` を含んでいない。`apps/test-vault/src/schema.ts`（29〜44行目）で `documentId` が必須であることを踏まえると、同種の欠落が test-vault 側の初回テストケース作成にも存在する可能性がある。これは docs-vault の Spec 執筆に閉じる本企画のテーマから外れるため、11章の未決事項として記録するに留める。

## 2. 誰の、どんな痛みか

- **新しくクローンしたメンバー（エンジニア・PdM 問わず）**: 同梱の `aurora` サンプルは読めるが、「自分のプロダクトを1つ足す」という最初の一歩で `schema.ts` を読み解き、`documentId` の存在に気づかず起動時エラーに遭遇する。挫折ポイントが `pnpm dev` した瞬間に来る。
- **Claude Code を使える人**: `/discover-screens` → `/extract-spec` という「本来なら数分で終わるはずの」導線を信じて実行すると、型エラーまたは CLAUDE.md 違反（テンプレートリテラル直書き）の出力を受け取り、結局手で書き直す羽目になる。スキルへの信頼が失われ、次回から使われなくなる。
- **Claude Code を使えない／使わない人**: `.claude/skills` の存在自体が README.md からリンクされておらず、そもそも自動生成という選択肢の存在を知らない。手書き一択だが、その手書きの指針（必須フィールド・命名規則・content の書式）もどこにも整理されていない。
- **チームで書き方を揃えたい人（レビュアー）**: 導線が無いため各自が独自の手順を確立してしまい、`documentId` の付け方、`content` の見出し構成、ノード座標の付け方がファイルごとにばらつく。後から一括修正するコストがかかる。

## 3. 提案（To-Be）

必要なのは「アプリ内でSpecを編集・保存できるようにする」ことではない。ファイルシステムへの書き出し・読み込みは CLAUDE.md が明示的に未実装方針としている領域であり、本企画でも踏み込まない。必要なのは、**今すでにある「書く」ための入り口（README・スキル・CLI）を、現行スキーマに追従させ、迷わず・失敗せずに最初の1本へたどり着けるようにする**ことである。

### 比較

| 案 | 概要 | Pros | Cons |
| --- | --- | --- | --- |
| **A: 修理 + スキャフォールドCLI + 検証CLI（推奨）** | ①壊れている `extract-spec` 系ドキュメント/スキルを現行スキーマに合わせて修理する。②`documentId` 自動採番込みで `project.ts` / Spec 雛形を生成する CLI (`scripts/scaffold-spec.mjs`) を新設する。③必須フィールド・座標重複・DAG崩れを機械チェックする CLI (`scripts/validate-specs.mjs`) を新設する。④Spec 0件時のアプリ内メッセージを案内文に差し替える | 既存の `scripts/*.mjs`（`assign-document-ids.mjs` 等）と同じ思想・同じ関数を再利用でき、二重実装が発生しない。「動くと思ったら壊れていた」を根本から解消する。CLI は依存ゼロで既存パターンに完全準拠 | 実装対象が4種類（ドキュメント・スキル・CLI2本・アプリ文言）にまたがり、他の3企画よりタッチポイントが分散する（Phase分割で吸収） |
| B: ドキュメント/スキル修理のみ（CLI新設なし） | 1-2の壊れた記述を直すだけに留める | 変更範囲が最小。すぐ着手できる | `documentId` の手書き・座標重複は相変わらず起きうる。「知っていれば防げるが、知らないと踏む」地雷が本質的には残る |
| C: アプリ内 GUI エディタで Spec を作成・保存する | docs-vault 上のフォームで Spec を編集し、そのままファイルとして永続化する | 学習コストが最も低い（ブラウザだけで完結） | **却下**。CLAUDE.md の未実装方針「ファイルシステムへの書き出し・読み込み（ローカルファイル連携）」に正面から抵触する。docs-vault はフロントのみの Vite アプリでファイルシステムに書き込む手段を持たない（`team-shared-vault` 企画が確認した通り、`import.meta.glob` によるビルド時読み込みのみ）。GUI編集は `product-spec/ui-review-and-next-steps.md` の「編集機能は永続化がないため過大に見せない」という既存の反省にも反する |

**推奨: 案A。** 理由は3点。

1. 1-2 で明らかにした通り、現状の `extract-spec` 系は「存在するが壊れている」状態であり、これを放置したままスキャフォールドCLIだけ足しても、AI主導の導線とCLI主導の導線が矛盾したまま並走する。両方を同じスキーマ理解の上に揃える必要がある。
2. `documentId` の採番ロジック（`formatDocumentId` / `nextSequence` / `projectKeyOf`）はすでに `packages/domain/src/documentId.ts` と `packages/domain/src/project.ts` に実装済みで、`scripts/assign-document-ids.mjs` がそれを import して使っている（`assign-document-ids.mjs` 26〜32行目のimport文）。新設する `scaffold-spec.mjs` も同じ関数を import するだけでよく、採番ロジックの二重実装は発生しない。
3. 検証（`validate-specs.mjs`）も同様に `assertUniqueDocumentIds` を再利用でき、「必須フィールドが揃っているか」「ノード座標が重複していないか」「DAGが崩れていないか」という、これまで CLAUDE.md の"デバッグTips"（人間の記憶）に頼っていたチェックを、`check-spec-drift.mjs` と同じ立ち位置の独立CLIとして機械化できる。

## 4. スコープ

### やること

- `.claude/skills/extract-spec/SKILL.md`、`.claude/skills/extract-spec/scripts/extract-spec-workflow.js`、`.claude/skills/HOWTO-spec-extraction.md`、`.claude/skills/README.md` を現行スキーマ（`documentId` 必須・`ProjectId` は string・`project.ts` に `tokens` を持たない・配列 `.join("\n")` 形式・パスは `apps/docs-vault/`）に合わせて修理する。
- ルート `README.md` の「仕様書を追加する」節に、`documentId` 採番手順と `.claude/skills` の存在（自動生成という選択肢があること）を明記する。
- 新規 CLI `scripts/scaffold-spec.mjs`: `project.ts` の雛形生成、および `documentId` 自動採番込みの Spec 雛形生成。
- 新規 CLI `scripts/validate-specs.mjs`: 必須フィールドの存在・型、`documentId` の形式・一意性、フローの座標重複・DAG崩れ・存在しないノード参照を機械チェックする。`pnpm` スクリプト `verify:specs` として登録する。
- `apps/docs-vault/src/features/spec/SpecList.tsx` と `FirstView.tsx` の「0件」表示を、検索フィルターによる0件（既存のまま）と、プロジェクトに Spec が本当に0件（新規）とで文言を分岐させ、後者にだけスキャフォールドCLIの使い方を1行案内する。

### やらないこと（意図的に外すもの・理由つき）

| 除外項目 | 理由 |
| --- | --- |
| アプリ内 GUI での Spec 作成・保存 | CLAUDE.md「未実装・将来検討事項」の「ファイルシステムへの書き出し・読み込み（ローカルファイル連携）」に抵触する。3章の案Cとして比較検討のうえ却下 |
| zod 等バリデーションライブラリの新規導入 | CLAUDE.md「絶対に守ること」の「外部ライブラリを追加しない」に反する。`validate-specs.mjs` は他の `scripts/*.mjs`（`check-spec-drift.mjs` 等）と同じく Node 標準 (`fs` / `path`) のみで、プロパティの存在・`typeof` チェックを手書きする。zod を入れれば宣言的に書けるという利点はあるが、依存ゼロという既存の設計判断（`design-decisions.md` の「外部ライブラリを使わない理由」）を崩すコストの方が大きいと判断する |
| `verify:specs` を `pnpm build` のゲート（`verify:ids` 相当）にする | このリポジトリに常駐 CI 基盤がある前提が今は取れていない。`team-shared-vault` 企画の Phase 2（CI ビルド導入）が採用された段階で、`verify:ids` と並べて `build` に組み込むかどうかを合わせて判断する（11章） |
| 仕様の鮮度（fresh/aging/drifted）表示・コード差分検知 | `spec-freshness-guard` 企画のテーマ。本企画は「初めて書く」までに閉じ、書き終えた後の鮮度維持には触れない |
| 仕様⇔テストの実在検証・ドリフト検知・Scenarioアンカー | `spec-test-traceability` 企画のテーマ。本企画は Spec 単体を書き上げるまでに閉じ、TestCase との紐付けには触れない |
| specs のコミット・共有・静的ホスティング配信 | `team-shared-vault` 企画のテーマ。本企画はローカルで1本書き上げるまでに閉じ、それをチームに見せる配布は扱わない |
| `extract-testcases` skill の修正 | 1-6で確認した通り、既に現行パス・現行スキーマに追従できている（`tokens` を含めない旨も明記済み）。documentId 欠落のみ別課題として11章に記録する |
| ノードのドラッグ&ドロップ移動・ループエッジ・AI自動生成フロー・Mermaidインポート・フローとGherkinの自動連携 | CLAUDE.md「未実装・将来検討事項」および `design-decisions.md`「見送った機能と理由」に明記された既定方針。本企画のCLI・ドキュメント修理はこれらに一切触れない |
| オンボーディングツアー（`docsTourSteps`）へ「Spec の書き方」ステップを追加する | 1-4の通りツアーは「閲覧者向け」の文脈で設計されており、`storageKey` のバージョン管理（`DOCS_TOUR_KEY`）も既読フラグの意味も閲覧導線に最適化されている。書く側の案内は同じ画面の別の場所（一覧の空状態）に静的に置く方が、ツアーの一貫性を壊さない。混在させるかどうかは11章で判断を仰ぐ |

## 5. 想定データモデル / 型の変更

**無し。** `packages/domain`（`Specification` / `Project` / `documentId.ts`）にも、`apps/docs-vault/src/schema.ts`（`SpecFile` / `ProjectFile`）にも一切手を入れない。1-1〜1-2 で確認した通り、必要なフィールドと採番ロジックは全て既存実装（`documentId.ts` の `formatDocumentId` / `nextSequence` / `parseDocumentId`、`project.ts` の `projectKeyOf`）の中にすでにある。欠けているのはそれを**新規ファイル作成前に**呼び出す入り口であり、型ではなくCLIのインターフェースを設計する。

### `scripts/scaffold-spec.mjs`（新設）

`scripts/assign-document-ids.mjs` と同じ argv パース方式（`process.argv.includes` / `indexOf`、外部ライブラリ不使用）を踏襲する。

```
node scripts/scaffold-spec.mjs --project <projectId>
  # <projectId> の project.ts が無ければテンプレートから新規作成する。
  # 既にあれば「既に存在します」と表示して何もしない（冪等）。

node scripts/scaffold-spec.mjs --project <projectId> --spec <screen-id> [--title "..."] [--category "..."]
  # specs/<projectId>/<screen-id>.ts を新規作成する。
  # project.ts が無ければ先にそちらのテンプレートも生成する。
  # documentId は packages/domain/src/documentId.ts の
  # formatDocumentId(projectKeyOf(project), nextSequence(...)) を
  # そのまま import して算出する（assign-document-ids.mjs と同一ロジック）。
  # --title / --category を省略した場合は "TODO: タイトルを記入" 等の
  # プレースホルダーを差し込み、型チェックは通るが中身は空とわかる状態にする。
```

`project.ts` のテンプレート（`ProjectFile` の必須4フィールドのみ。**`tokens` は書かない** — 1-2で確認した通り、これが現行スキーマとの唯一の分岐点であり、意図的に強調する）:

```typescript
import type { ProjectFile } from "../../src/schema";

const project: ProjectFile = {
  id: "<projectId>",
  name: "TODO: 表示名を記入",
  description: "TODO: 一行の説明を記入",
  icon: "◆",
};

export default project;
```

Spec のテンプレート（`content` は CLAUDE.md 必須ルール通り配列 `.join("\n")` 形式で生成する。見出し構成は `extract-spec` の Step 4 が既に定義している「概要 / 画面構成 / ユーザーアクション / 受け入れ条件」に合わせ、書き手が自動生成でも手書きでも同じ骨格に慣れられるようにする）:

```typescript
import type { SpecFile } from "../../src/schema";

const spec: SpecFile = {
  documentId: "<自動採番>",
  title: "<--title または TODO プレースホルダー>",
  category: "<--category または TODO プレースホルダー>",
  tags: [],
  status: "draft",
  updatedAt: "<実行日、YYYY-MM-DD>",
  content: [
    "## 概要",
    "",
    "TODO: この画面が何をする画面かを1〜2文で書く。",
    "",
    "## 画面構成",
    "",
    "- TODO: ユーザーが目にするUI要素を箇条書きで",
    "",
    "## ユーザーアクション",
    "",
    "- TODO: ユーザーが行える操作を箇条書きで",
    "",
    "## 受け入れ条件（Gherkin形式）",
    "",
    "```gherkin",
    "Feature: TODO",
    "",
    "  Scenario: TODO",
    "    Given TODO",
    "    When TODO",
    "    Then TODO",
    "```",
    "",
  ].join("\n"),
  usecases: [
    {
      id: "uc1",
      title: "TODO: ユースケース名",
      description: "TODO",
      nodes: [
        { id: "n1", type: "start", label: "開始", x: 0, y: 0, description: "TODO" },
        { id: "n2", type: "end", label: "完了", x: 1, y: 0, description: "TODO" },
      ],
      edges: [{ id: "e1", from: "n1", to: "n2", label: "" }],
    },
  ],
};

export default spec;
```

雛形のノードは最初から座標重複の無い2ノード構成（`x:0,y:0` → `x:1,y:0`）にし、1-5 で挙げた「座標重複」の地雷を初手から踏まないようにする。

### `scripts/validate-specs.mjs`（新設）

```
node scripts/validate-specs.mjs [--project <projectId>]
```

チェック内容（すべて `check-spec-drift.mjs` と同じく標準出力にレポートし、問題があれば `process.exitCode = 1`）:

1. `SpecFile` 必須フィールド（`documentId` / `title` / `category` / `tags` / `status` / `updatedAt` / `content` / `usecases`）の存在と大まかな型（`typeof` レベル）。
2. `documentId` の形式・一意性 — `packages/domain/src/documentId.ts` の `assertUniqueDocumentIds` をそのまま import して使う（`loader.ts` と同一関数、二重実装を避ける）。
3. 同一 `usecase` 内で `x, y` の組が重複する `FlowNode` が無いか（1-5 で機械チェックが存在しないことを確認した項目）。
4. `FlowEdge.from` / `to` が実在する `node.id` を指しているか。
5. `usecase.nodes` / `edges` からグラフを組み立て、トポロジカルソートで閉路（ループエッジ）が無いか — CLAUDE.md「フロー図にループエッジを追加する」禁止を、初めて機械的に裏付ける。

## 6. 画面・UXへの影響

### docs-vault

- **`SpecList.tsx`**（262〜266行目付近）: 「検索・タグによる絞り込みの結果が0件」と「プロジェクトに Spec が1件も無い」を分岐させる。後者（`search` と `activeTag` が両方とも未指定 かつ 実件数0）のときだけ、`node scripts/scaffold-spec.mjs --project <id> --spec <name>` を案内する1〜2行の文言を追加する。この画面は `ui/glass.ts` が明記する意図的な例外（test-vault とのピクセル一致のため生の hex を許容する）の対象であるため、新規テキストも同ファイルの `c.dim` / `c.faint` を再利用し、新たな hex 値は増やさない。
- **`FirstView.tsx`**（52〜54行目付近）: `filteredCount === 0` かつ検索・タグが未指定のとき、「0 件の仕様書 - 左のリストから選択してください」という矛盾した文言をやめ、「まだ仕様書がありません。CLI で最初の1本を作成してください」の系統に差し替える。この画面は既に `app-*` Tailwind クラス（`text-app-muted` 等）で統一されているため、新規テキストも同じクラスを使う。
- 変更は「テキストの出し分け条件」と「文言」のみで、レイアウト・コンポーネント構造・状態管理には触れない。

### test-vault

- 影響しない。本企画は docs-vault の Spec 執筆導線のみを対象とし、test-vault の TestCase 作成導線（1-6 で触れた `extract-testcases` の欠落含む）には触れない。

### 影響しない画面

- FlowView / FlowCanvas / NodePanel（フロー図関連） — `validate-specs.mjs` は CLI であり、フロー描画ロジックそのものには触れない。
- SpecDetail / MarkdownView（Gherkinハイライト含む） — 無変更。
- `OnboardingProvider` / `Spotlight`（既存の閲覧ツアー） — `docsTourSteps` の内容・`storageKey` は変更しない（4章参照）。
- プロダクト切り替え（`switchProject`） — 無変更。

## 7. 段階的リリース計画

### Phase 1（S）— 壊れている導線の修理

- `.claude/skills/extract-spec/SKILL.md`、`extract-spec-workflow.js`、`HOWTO-spec-extraction.md`、`.claude/skills/README.md` を現行スキーマに合わせて修理する（1-2 で挙げた6箇所すべて）。
- ルート `README.md` に `documentId` 採番手順と `.claude/skills` の存在を追記する。
- コード変更を一切伴わない（ドキュメント・スキル定義のみ）ため、最もリスクが低く、かつ「動くと思ったら壊れていた」という最悪の第一印象を即座に解消できる。単体リリース推奨、最優先。

### Phase 2（S）— スキャフォールドCLI

- `scripts/scaffold-spec.mjs` を新設する。
- `documentId.ts` / `project.ts` の既存関数を import するのみで、`packages/domain` 側の変更は不要。
- 単体で価値が出る理由: Phase 1 だけでも「正しい手順」は分かるようになるが、それでも `documentId` の採番と定型文の入力は手作業のまま。CLI化することで「間違えようがない」状態になる。

### Phase 3（S）— 検証CLI

- `scripts/validate-specs.mjs` を新設し、`package.json` に `verify:specs` を追加する。
- `assertUniqueDocumentIds` を再利用するのみで、`packages/domain` 側の変更は不要。
- 単体で価値が出る理由: Phase 2 の CLI を使わず手書きした Spec に対しても、書き終えた後にセルフチェックできる安全網になる。

### Phase 4（S）— アプリ内ゼロ件ガイダンス

- `SpecList.tsx` / `FirstView.tsx` の空状態文言を差し替える。
- 単体で価値が出る理由: Phase 1〜3 を知らずに `pnpm dev` だけした人にも、アプリの中で次の一歩（CLIコマンド）が見える。

各 Phase は独立してリリース可能。Phase 1 → Phase 2 → Phase 3 → Phase 4 の順が自然だが、Phase 4 のみ他の Phase と依存関係が無いため、着手順の入れ替えは可能。

## 8. 成功指標

このリポジトリにはアクセス解析・テレメトリ基盤が無く、本企画でも追加しない（`team-shared-vault` 企画と同じ理由でスコープ外）。したがって指標は定性・手動観測ベースとする。

- Phase 1 完了後、`/discover-screens` → `/extract-spec` を実際に実行して得られる Spec が `vp check` を通る割合（現状はほぼ確実に失敗する状態からの改善を確認する）。
- 新規に `specs/` へ追加されるファイルのうち、`node scripts/validate-specs.mjs` の初回実行で問題が検出される件数（導入直後をベースラインとし、CLI・ドキュメントが定着するにつれて減っていくことが望ましい）。
- 新しいメンバーが「clone → 最初の1本の Spec を `specs/` に追加 → `pnpm dev` で表示確認」まで迷わずたどり着けたか（利用者ヒアリングで確認）。
- `scaffold-spec.mjs` 経由で作成されたファイルと、手書きされたファイルの比率（CLI の採用率の目安。ただし `specs/` の大半は `.gitignore` 対象でリポジトリ側から件数を集計できないため、口頭ヒアリングでの定性確認に頼らざるを得ない点を留意する）。

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| `extract-spec-workflow.js` のプロンプト修正が、AIエージェントが生成する Spec の品質そのものに悪影響を与える（プロンプト変更の意図しないリグレッション） | 修正後、`aurora` の `auth-flow.ts` に相当する既知の画面（架空でよい）を対象に一度実際に `--dry-run` で走らせ、出力プレビューが `SpecFile` の要件（`documentId` 抜き・配列join形式）を満たすことを人手で確認してからマージする |
| `scaffold-spec.mjs` が `assign-document-ids.mjs` と別実装の採番ロジックを持ってしまい、将来どちらかだけ直されてズレる | `packages/domain/src/documentId.ts` の `formatDocumentId` / `nextSequence` / `projectKeyOf` を両スクリプトが共通 import する設計に固定する。5章のインターフェース設計はこの前提で書いている |
| `validate-specs.mjs` の閉路検出・座標重複検出が既存の正常な Spec（`aurora/auth-flow.ts` 等）を誤って「壊れている」と判定する | `aurora/auth-flow.ts` を既知の正常系ケースとして固定し、リリース前に必ず「問題なし」判定になることを確認する（10章のテスト観点にも明記） |
| Phase 1 のドキュメント修理を、実際に Claude Code を使わずレビューだけで終わらせてしまい、修理漏れに気づけない | `--dry-run` オプションでの生成物プレビューをレビュー観点に含め、可能であれば実際に一度 `/discover-screens` → `/extract-spec` を実行して人が最終確認する運用にする |
| `SpecList.tsx` / `FirstView.tsx` の文言分岐条件を誤り、「検索で絞り込んだら0件」のときにも新しい案内文が出てしまう（既存の意味を壊す） | 分岐条件を「`search` が空文字 かつ `activeTag` が null かつ `projectSpecs.length === 0`」のように、フィルター未使用であることを明示的に条件へ含める。10章のテスト観点で両条件を個別に確認する |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| `scaffold-spec.mjs` — 新規プロジェクト | `project.ts` が存在しない `projectId` を指定して `--project` のみ実行 | `tokens` を含まない4フィールドのみの `project.ts` が生成される |
| `scaffold-spec.mjs` — 既存プロジェクト | 既に `project.ts` があるプロジェクトに `--project` のみ実行 | 「既に存在します」と表示し、ファイルを上書きしない（冪等） |
| `scaffold-spec.mjs` — 新規Spec | `--spec <screen-id>` 付きで実行 | `documentId` が自動採番され、`content` が配列 `.join("\n")` 形式で生成される |
| `scaffold-spec.mjs` — documentId 連番の継続 | 手書きで `MYAPP-1`〜`MYAPP-3` が既に存在するプロジェクトで実行 | 次の採番が `MYAPP-4` になる（`nextSequence` の既存ロジックに委譲されているため） |
| `scaffold-spec.mjs` — 同名ファイルの再生成 | 既に存在する `<screen-id>.ts` に対して同じ `--spec` を指定 | 上書きせず、既存ファイルがある旨を表示して中断する |
| `validate-specs.mjs` — 必須フィールド欠落 | `title` を欠いた Spec ファイルを検証 | 欠落フィールド名とファイルパスを含むエラーが1件報告される |
| `validate-specs.mjs` — 座標重複（境界値） | 同一 `usecase` 内で2ノードが同じ `x, y` を持つ場合 / 別の `usecase` 間で同じ `x, y` を持つ場合 | 前者はエラー、後者はエラーにならない（usecase 単位でのみ重複を見る） |
| `validate-specs.mjs` — DAG崩れ | `edges` が `n1→n2→n1` のような閉路を作る場合 | 閉路を検出してエラー1件を報告する |
| `validate-specs.mjs` — 存在しないノード参照 | `edge.to` が `nodes` に存在しない `id` を指す場合 | エラーとして報告する |
| `validate-specs.mjs` — 正常系 | `aurora/auth-flow.ts`（座標重複なし・DAG成立・documentId 一意）を検証 | エラー0件で完走する（9章のリスク対策と対応） |

### 既存機能への影響（リグレッション）

| 対象 | 確認内容 | リスク理由 |
| --- | --- | --- |
| `apps/docs-vault/src/loader.ts` の `assertUniqueDocumentIds` 呼び出し | `scaffold-spec.mjs` で生成したファイルを `pnpm dev` で開いてもロードエラーが起きない | `validate-specs.mjs` と `loader.ts` は同じ検証関数を共有するため、CLI側だけ通って実行時に落ちる、という食い違いが起きないことを確認する |
| `scripts/assign-document-ids.mjs --verify` | `scaffold-spec.mjs` で生成した `documentId` を含むファイル群に対して実行しても、重複・形式不正として検出されない | 採番ロジックを共有している前提が崩れていないかの直接確認 |
| SpecList の検索・タグフィルター（`App.tsx` の `filteredSpecs`） | 検索語やタグを指定した状態で0件になったとき、新しい「Specが無い」文言ではなく従来の「該当する仕様書がありません」が出る | Phase 4 の分岐条件を誤ると、検索結果0件時にも的外れな CLI 案内が出てしまう |
| フロービューア（`FlowView` / `FlowCanvas`） | 既存 Spec のノード・エッジ表示、DAGレイアウトに変化がない | 本企画はフロー描画ロジックに触れないが、`validate-specs.mjs` が参照する型（`FlowNode`/`FlowEdge`）は共有のため無関係であることを確認する |
| Markdown / Gherkin レンダリング（`MarkdownView`） | `scaffold-spec.mjs` が生成した `content`（Gherkinブロックを含む）が既存レンダラーで正しくハイライトされる | `content` の書式（見出し・Gherkinフェンス）を新規テンプレートで作るため、既存パーサーとの整合を確認する必要がある |
| プロダクト切り替え（`switchProject`） | 新規プロジェクトを `scaffold-spec.mjs` で作成後、サイドバーのセレクトに反映されることを確認する | `import.meta.glob` の eager 読み込みは Vite の再起動・HMR が絡むため、反映タイミングの確認が必要 |
| `extract-testcases` skill の既存動作 | Phase 1 の `extract-spec` 修理後も、`extract-testcases` が生成する TestCase の `specId` 対応関係が壊れない | `extract-spec` 側で `id` の生成規則（`${projectId}-${fileId}`）を変更しないことを確認する（`loader.ts` 26〜30行目の規則を維持） |
| `OnboardingProvider` のスポットライト対象（`data-tour="list"` 等） | Phase 4 でリストの空状態テキストを変更しても、`data-tour` 属性を持つ親要素のセレクタ解決に影響しない | `data-tour="list"` は空状態メッセージの外側の div に付与されており（`SpecList.tsx` 173〜183行目）、内部テキストのみの変更であれば `useTargetRect` の対象要素取得に影響しないはずだが、念のため確認する |

### レスポンシブ

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 768px 未満（モバイル） | Spec が0件のプロジェクトをモバイル幅で開く | `App.tsx` の分岐上、モバイルでは `FirstView` を使わず `SpecList` の空状態テキストのみが表示される（142行目付近の `isMobile \|\| !project` 分岐）ため、`SpecList.tsx` 側の文言のみでモバイル・PC 両方をカバーできていることを確認する |
| 768px 境界の切り替え | ウィンドウリサイズで PC⇔モバイルが切り替わる瞬間 | 空状態文言の表示位置・折り返しが崩れない（新規追加はテキスト1〜2行のみのため、既存の `listPanelStyle` のレイアウトに収まることを確認する） |

### データ整合性

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| `documentId` の一意性 | `scaffold-spec.mjs` 生成分・手書き分・`assign-document-ids.mjs` 採番分が混在するプロジェクトで `pnpm build`（`verify:ids` 含む）を実行する | 重複・形式不正が発生しない |
| `.gitignore` との整合 | `scaffold-spec.mjs` が書き込む先は既存の `specs/<projectId>/` 配下であり、`aurora` 以外は引き続き `.gitignore` の対象のままである | 本企画は `.gitignore` のルールに一切手を入れない（`team-shared-vault` 企画の担当領域）ことを確認する |
| フローのノード座標重複・DAG成立 | `validate-specs.mjs` が既存の `aurora/auth-flow.ts` を正常判定すること（回帰チェック） | 新規検証ロジックが既存の正しいデータを誤検知しない |

### デザインシステム整合

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| `SpecList.tsx` の新規テキスト | `ui/glass.ts` の `c.dim` / `c.faint` を使っており、新しい生の hex 値を追加していない | 同ファイルが明記する「test-vault とのピクセル一致のための意図的な例外」という既存方針を維持し、そのファイル内では独自の色を増やさない |
| `FirstView.tsx` の新規テキスト | `text-app-muted` / `text-app-dim` など既存の `app-*` Tailwind クラスのみを使っている | この画面は既に SSoT（`@specvault/design-system`）準拠であり、そこに直書き hex を混入させない |
| CLI (`scaffold-spec.mjs` / `validate-specs.mjs`) | UI を持たないため、デザイントークンは対象外である | スコープ確認のみ |

### 環境制約

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 外部ライブラリ非依存 | `scaffold-spec.mjs` / `validate-specs.mjs` が Node 標準 (`fs` / `path` / `child_process`) のみを使用している | `package.json` に新規依存が増えていないこと |
| localStorage/sessionStorage 不使用 | Phase 4 のアプリ内文言変更が `usePersistedState` 等の永続化を新たに使っていない | 表示条件はメモリ内の `search` / `activeTag` / `specs.length` のみから導出され、ブラウザストレージに依存しない |
| テンプレートリテラル内のバックティック | `scaffold-spec.mjs` が生成する `content` が必ず配列 `.join("\n")` 形式であり、Gherkin フェンス（` ``` `）を含んでもパースエラーを起こさない | CLAUDE.md「絶対に守ること」2番の直接的な検証 |

## 11. 未決事項（レビューで判断したいこと）

1. **`verify:specs` を `pnpm build` のゲート（`verify:ids` と同様）にするか。** 現状このリポジトリに CI は無く、`team-shared-vault` 企画の Phase 2（CI ビルド導入）が採用された場合に合わせて検討するのが自然だが、先に手動CLIとして独立させておくだけに留めるかどうかは判断を仰ぎたい。
2. **`extract-testcases` の `documentId` 欠落（1-6）をどう扱うか。** 本企画のPhase 1 に含めて一緒に直すか、test-vault 側の別課題として切り出すか。テーマ上は docs-vault の Spec 執筆に閉じたいが、直す労力は小さく「ついでに直す」判断もあり得る。
3. **`scaffold-spec.mjs` が挿入する TODO プレースホルダーの粒度。** 見出しのみ（本企画の想定）に留めるか、もう少し書き方のヒント文（例: 「ユーザーが目にするUI要素を名前で書く」等、`extract-spec` の記述ルールにある禁止事項の要約）まで埋め込むか。厚くしすぎると「型は通るが中身が薄いSpec」の量産を助長しないかも合わせて判断したい。
4. **`extract-spec-workflow.js` の修正範囲。** 本企画は「現行スキーマに追従させる」最小修正を想定している。ついでにプロンプトの生成品質自体（カテゴリ表現・複雑度判定の精度等）まで見直すかは、AI生成の品質チューニングという別テーマになるため、着手前に切り分けを確認したい。
