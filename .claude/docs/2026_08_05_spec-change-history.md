# 企画: 仕様の変更履歴と差分ビュー（What Changed / Spec History）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-05 |
| テーマ | Spec 自身の変更履歴を SpecVault 内で読めるようにする |
| 想定規模 | M（Phase 1 単体は S、Phase 2〜3 を含めて M） |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

### 1-1. Specification は「最終更新日の1点」しか持たない

`packages/domain/src/specification.ts`（55-64行目）の `Specification` 型が持つ時間軸の情報は、
`DocumentBase.updatedAt`（`document.ts` 30行目、単一の日付文字列）と、任意の
`SpecificationSource.verifiedAt`（コードと突き合わせた検証日、48-51行目）の2つだけである。
どちらも「今どうなっているか」の1点のスナップショットであり、「そこに至るまで何が起きたか」の
系列を表す構造を持たない。`apps/docs-vault/src/schema.ts` の手書きスキーマ `SpecFile`（78-104行目）
も同様で、`updatedAt` を書き換えるたびに、それ以前の状態は何も残らず上書きされる。

### 1-2. 「前回読んだときとの差分」を示す仕組みがアプリのどこにもない

`apps/docs-vault/src/features/spec/SpecDetail.tsx` のヘッダー（100-110行目）は `spec.source` が
あれば「検証済み {commit}・{date}」を出すだけで、これは 1-3 節で述べる通りコード側との整合性を
示すシグナルであって、Spec の本文（`content`）自体がいつ・どう変わったかとは無関係である。
`SpecList.tsx` の一覧行（185-260行目付近）もタイトル・ステータスドット・タグ数のみで、
「最後に見てから変わったか」を示す要素は一切ない。利用者は毎回、仕様書を最初から通読して
変化点を自分で見つけるしかない。

### 1-3. 既存の「検証済み」表示は別の関心事であり、本文の変更履歴の代わりにならない

`spec.source`（`SpecificationSource`）は「コードと突き合わせて正しさを確認した記録」であり、
`.claude/docs/2026_08_04_spec-freshness-guard.md` が扱う「Spec とコードの乖離＝古いかもしれない
という警告シグナル」の土台である。これは Spec の**内容自体が変わったかどうか**とは独立した軸で、
`source.verifiedAt` を更新しても `content` が1文字も変わっていないことは普通にある（逆もまた然り）。
両者を混同すると「検証済みだから中身も新しいはず」という誤解を招く。本企画はこの `source` には
一切触れず、`content`／`usecases` そのものの変化を扱う。

### 1-4. `git log` / `git diff` を自分で叩くしかないが、その前提が大多数の Spec で成立しない

`.gitignore`（該当行）:

```
# 個人の仕様書はローカル保持・非公開。サンプルの aurora のみデモ用に追跡する
apps/docs-vault/specs/*
!apps/docs-vault/specs/aurora
```

README.md にも「`specs/aurora/` 以外の `specs/` 配下は `.gitignore` で除外している。各自の仕様書は
ローカルで管理され、リポジトリには公開されない」と明記されている。実際に確認すると、このリポジトリで
コミット履歴を持つ Spec ファイルは `apps/docs-vault/specs/aurora/auth-flow.ts` の1本だけであり、

```
8b6dd1c add: id追加
ab10742 refactor: product を project にリネーム（Phase 2）
46c99ae feat(docs-vault): 仕様に対応画面の URL/クエリパラメータを表示できるようにする
16616d7 refactor(design-system): プロダクト別トークンを廃止し root の SSoT へ統一
255c3bf docs: add README, MIT LICENSE, and Aurora sample spec
```

という5件のコミットが残っている。つまり「`git log` を叩けば分かる」という前提は、サンプルの
aurora 以外の**実運用で使われる Spec のほとんどには最初から成立しない**。`scripts/check-spec-drift.mjs`
が `git diff` を使う対象も、このリポジトリ自身ではなく `project.ts` の `repo.path` が指す**プロダクト側の
ソースコードリポジトリ**であり、SpecVault リポジトリ自身の Spec ファイルの変更履歴を追う仕組みでは
ない。したがって「仕様書自体の変更履歴を SpecVault 内で読めるようにする」ためには、Git 履歴に依存
しない手段を主軸に据える必要がある。この事実は3章の設計判断（Git 由来の履歴抽出を主軸にしない理由）
に直結する前提条件である。

### 1-5. Markdown / Gherkin のレンダラーは「今の1本の文字列」を描画する専用設計

`apps/docs-vault/src/features/markdown/MarkdownView.tsx` の `renderBlocks()`（84-206行目）と
`splitSections()`（214-232行目）は、`content: string` を受け取ってその場でブロック・セクションに
分解して描画する純粋関数であり、複数バージョンの `content` を比較する機能は持たない。ただし
`splitSections()` が `## ` 見出し単位でセクションを切り出すロジックは、本企画が「どのセクションが
変わったか」を機械的に言い当てる際にそのまま再利用できる資産である（5章参照）。

## 2. 誰の、どんな痛みか

- **仕様の定期閲覧者（PdM・デザイナー・開発者）**: 数週間ぶりに開いた Spec で「前と何が変わったか」を
  知りたいが、今の UI では通読して記憶と照合するしかない。特に長い Spec ほどコストが高い。
- **レビュアー**: 受け入れ条件（Gherkin）が更新されたとき、「いつ・なぜ変わったのか」の背景を知りたい。
  現状は `content` を書き換えた本人に直接聞くか、Slack 等の会話ログを掘るしかない。これは
  `.claude/docs/2026_08_04_spec-test-traceability.md` が扱う「Spec の Gherkin と TestCase の
  Gherkin がズレていないか」の**手前**にある問題 — そもそも Spec 側で「いつ・なぜ変わったか」が
  読めなければ、テスト側の更新要否を判断する材料が弱いままになる。
- **仕様の書き手自身**: 過去に自分が書いた受け入れ条件を後から見返して「これは最初からこうだったか、
  途中で変えたのか」を思い出せない。変更の意図（なぜそう変えたか）は、Git のコミットメッセージにすら
  残っていないことが 1-4 節の通りほとんどである。

## 3. 提案（To-Be）

### 3-1. 前提となる設計判断: Git 履歴に依存しない「自己完結型チェンジログ」を主軸にする

1-4 節の通り、Spec ファイルの大半は `.gitignore` によりこのリポジトリの Git 管理下にない。
したがって「Git の commit 履歴から自動抽出する」方式を主軸にすると、Day 1 では
`aurora` サンプル1本にしか機能しない企画になってしまう。そこで、**Spec 自身のデータ
（`SpecFile`）の中に、変更のたびに追記していく `changelog` という配列を持たせる**方式を主軸に
据える。`codeRefs` や `source` と同じく「著者が手で管理する任意フィールド」という既存パターンを
踏襲するため、新しい概念をアプリに持ち込まない。

Git が使える場合（`.claude/docs/2026_08_04_team-shared-vault.md` の Phase 1 でプロダクトが
オプトイン共有された場合）は、その Git 履歴を**チェンジログの記録を楽にする入力補助**として
使う拡張を Phase 4 として任意に用意する（3-3 節）が、これは強化オプションであり前提条件では
ない。

### 3-2. 方式の比較

| 案 | 概要 | Pros | Cons |
| --- | --- | --- | --- |
| **A: 自己完結型チェンジログ（推奨）** | `SpecFile` に `changelog: ChangelogEntry[]` を追加。著者が変更のたびに日付・要約を手で追記する。任意で `content` のスナップショットを持たせ、直前の記録との自前 diff を表示する | Git 管理下にあるかを問わず**全 Spec で Day 1 から機能する**。既存の `codeRefs`/`source` と同じ「手書きの任意フィールド」という設計思想を踏襲。実装がドメイン層＋UIのみで完結し、ビルドスクリプトへの依存が薄い | 著者が記録を忘れると履歴が欠落する（＝`updatedAt` を更新し忘れるのと同種のリスクで、目新しい弱点ではない） |
| B: Git ログの自動抽出 | `scripts/generate-spec-history.mjs` で Spec ファイル自身の `git log` を辿り、各コミット時点の `content` を `git show <sha>:<path>` で取得して自動で履歴・diff を生成する | 著者の記録漏れが起きない。コミットメッセージが「なぜ」の手がかりになる | 1-4 節の通り、**大多数の Spec は `.gitignore` によりこのリポジトリの Git 管理下にない**ため、`team-shared-vault` 企画の Phase 1（プロダクト単位オプトイン共有）が先に実現していない限り、ほぼ全 Spec で機能しない。前提条件が本企画の外側にある大きな依存を抱えることになる |
| C: `updatedAt` を配列化するだけ（最小案） | `updatedAt: string` を `updatedAt: string[]`（更新日の列挙のみ）に変える | 実装コストが最小 | 「いつ」しか分からず「何が・なぜ」変わったかが読めない。1章で述べた痛み（受け入れ条件がいつ・なぜ変わったか）を解決できておらず、企画の目的を満たさない |

**推奨: 案A**。Day 1 から全 Spec に対して価値が出ること、既存の「著者が手で任意フィールドを維持する」
という設計文化（`codeRefs`/`source` と同型）に自然に馴染むことを理由に採用する。案Bは
`team-shared-vault` の Phase 1 が実現し、かつ対象プロダクトがオプトインした場合にのみ効果を発揮する
**任意の強化**として Phase 4 に位置づける（案Aを置き換えるものではなく、案Aのデータへ補助入力する形で
共存させる。詳細は 3-3 節）。案Cは目的を満たさないため不採用。

### 3-3. 案Aの詳細設計

**チェンジログ・エントリの構造**

`ChangelogEntry` は「1回の意味のある変更」を表す。著者は Spec の `content` や `usecases` を
書き換えた際、次のようなエントリを手で1件追記する運用とする（`updatedAt` を更新する作業に
一言添える程度の負荷に留める）。

```ts
{
  date: "2026-08-05",
  summary: "OTP再送の待機時間を60秒→30秒に短縮。UXテストで離脱率が高かったため",
  kind: "content",
}
```

**本文スナップショットと自前 diff（任意強化）**

要約だけでは「具体的にどの文言がどう変わったか」までは分からない。そこで `contentSnapshot`
（記録時点の `content` 全文）を任意で持たせられるようにし、UI 側で**直前のスナップショットとの
行単位 diff** を自前実装（5章）で計算して表示する。この記録作業を手打ちのコピペに頼ると
負担が大きいため、補助スクリプト `scripts/record-spec-change.mjs` を用意する（既存の
`assign-document-ids.mjs`／`check-spec-drift.mjs` と同じ「動的 import で `.ts` を直接読み込む」
手法を踏襲し、Git の有無を問わずファイルシステム上の現在の `content` を読んでスナップショットを
作る。Git は使わない）。

```
node scripts/record-spec-change.mjs aurora auth-flow --summary "OTP再送の待機時間を短縮" --kind content
```

このスクリプトは対象 `.ts` ファイルを動的 import して現在の `content` を読み取り、
`changelog` 配列の末尾に `{ date: 今日, summary, kind, contentSnapshot: 現在のcontent }` を
追記して書き戻す（`assign-document-ids.mjs --write` と同様、`.backup/` へバックアップしてから
書き込む）。diff は「今追加するエントリの `contentSnapshot`」と「直前のエントリの
`contentSnapshot`」の間で計算される。

**変更セクションの自動判定（任意強化）**

`record-spec-change.mjs` は、直前の `contentSnapshot`（無ければ現在の `content` そのもの）と
今回の `content` を `MarkdownView.tsx` の `splitSections()` と同等のロジックで `## ` 見出し単位に
分割し、行内容が変化したセクションの見出し名を `affectedSections` として自動記録する。これにより
著者が種類を細かくタグ付けしなくても、「受け入れ条件（Gherkin形式）」セクションが変わった変更だけを
後から絞り込める（7章 Phase 3、8章参照）。

**「前回読んでから何が変わったか」の個人向け未読表示**

`apps/docs-vault/src/hooks/usePersistedState.ts` を使い、`docs-vault:lastSeenChangelogDate:<documentId>`
というキーで「この Spec の履歴タブを最後に開いた日付」を端末ローカルに保存する。`spec.changelog` の
中に、この日付より新しい `date` を持つエントリがあれば「未読の変更が {N} 件あります」を
SpecList の行と SpecDetail のヘッダーに小さく表示する。履歴タブを開いたタイミングで既読化する。

## 4. スコープ

### やること

- `Specification`（`packages/domain`）・`SpecFile`（`apps/docs-vault/src/schema.ts`）・`Spec`
  （`apps/docs-vault/src/types.ts`）に任意フィールド `changelog?: ChangelogEntry[]` を追加する。
- 行単位の自前 diff 関数を `packages/domain` に追加する（外部 diff ライブラリは使わない）。
- `SpecDetail.tsx` に「履歴」タブを追加し、`changelog` を新しい順に一覧表示する。`contentSnapshot`
  を持つ隣接エントリ間は diff（追加行/削除行のハイライト）を折りたたみ表示する。
- `record-spec-change.mjs` スクリプトを新設し、`content` のスナップショット取得と `changelog`
  追記、変更セクションの自動判定を機械化する（Git 非依存）。
- 「前回読んでから」の未読件数バッジを `usePersistedState` ベースでローカルに表示する。

### やらないこと（意図的に外すもの・理由つき）

| 除外項目 | 理由 |
| --- | --- |
| Git 履歴からの自動抽出をデフォルト経路にする | 1-4 節・3-2 節の通り、大多数の Spec がこのリポジトリの Git 管理下にないため、そのままでは機能しない。`team-shared-vault` の Phase 1（プロダクト単位オプトイン共有）が実現した場合の**任意強化**（Phase 4）として切り出し、依存関係を明示する |
| `usecases`（フロー図の nodes/edges）の構造的 diff | ノード座標・エッジの追加/削除/入れ替えを意味のある形で diff するのは、テキスト diff とは別次元の複雑さ（グラフ同型判定に近い）を要し、CLAUDE.md が禁じる「実装複雑度が高い割にUX向上が限定的」な機能に該当しうる。フロー変更は `ChangelogEntry.kind: "flow"` と `summary` の一言で説明する運用に留め、自動 diff は対象外とする |
| 仕様とテストの同期状態・ドリフト表示 | `.claude/docs/2026_08_04_spec-test-traceability.md` のスコープ。本企画は Spec 自身の変更履歴の可視化に閉じ、TestCase との突き合わせには踏み込まない |
| コードとの乖離・鮮度バッジ（fresh/aging/drifted/unverified） | `.claude/docs/2026_08_04_spec-freshness-guard.md` のスコープ。`source.verifiedAt` を軸にした「コードとの整合性」の話であり、本企画の「Spec 本文がいつ・なぜ変わったか」とは別軸。1-3 節で述べた通り両者を混同しない |
| 共有・配信・ホスティング | `.claude/docs/2026_08_04_team-shared-vault.md` のスコープ。本企画は「Git 管理下になくても機能する」ことを前提に設計しており、共有基盤の有無に依存しない |
| チェンジログの自動強制（`content` を変更したら記録必須にするガード） | `check-spec-drift.mjs` のような「検知して知らせる」CLI は Phase 4 の任意強化で検討しうるが、コミット前フックや CI ゲートでの強制は本企画の対象外（このリポジトリに常駐実行基盤がある前提が取れていない、という freshness-guard の判断を踏襲する） |
| チェンジログの編集 GUI（アプリ上から `changelog` を書き足せるフォーム） | `content` 自体の編集も現状アプリ内 GUI では行わない設計（Spec は `.ts` ファイルを直接編集する運用）。この一貫性を崩さない。記録は `record-spec-change.mjs` かファイル直接編集に統一する |
| `changelog` の永続的なストレージ最適化（過去 N 件のみ保持・圧縮等） | 現時点でエントリ数・データ量の実態が分からず、先回りした最適化は過剰投資。11章の未決事項に記載する |

## 5. 想定データモデル / 型の変更

`packages/domain/src/specification.ts` に追記する（既存フィールドは無改修）。

```typescript
// packages/domain/src/specification.ts への追記

/** 変更の大まかな種類。フロー（usecases）の構造的変更は diff 対象外のため summary のみで説明する */
export type ChangelogEntryKind = "content" | "flow" | "status" | "other";

export type ChangelogEntry = {
  /** YYYY-MM-DD。この変更を記録した日付 */
  date: string;
  /** 何を・なぜ変えたか（著者が手で書く一言。Git のコミットメッセージに相当） */
  summary: string;
  kind: ChangelogEntryKind;
  /**
   * 任意: この変更を記録した時点の content（Markdown本文）全文スナップショット。
   * record-spec-change.mjs が自動で埋める。手書きで summary のみ追記した場合は省略可
   * （その場合この entry は diff 表示されず summary のみ表示される）。
   */
  contentSnapshot?: string;
  /**
   * 任意: 直前の記録（なければ現在の content）との比較で変化が検出された
   * `## ` セクション見出しの一覧（例: ["受け入れ条件（Gherkin形式）"]）。
   * record-spec-change.mjs が算出する。手書きの場合は省略可。
   */
  affectedSections?: string[];
};

export type Specification = DocumentBase & {
  documentType: "SPECIFICATION";
  category: string;
  status: SpecificationStatus;
  content: string;
  usecases: Usecase[];
  codeRefs?: CodeRef[];
  source?: SpecificationSource;
  /** この Spec の変更履歴。配列末尾ほど新しい変更を追記する運用を推奨する */
  changelog?: ChangelogEntry[];
};
```

`apps/docs-vault/src/schema.ts` の `SpecFile` にも同型のフィールドを追加する（`SpecFileCodeRef`/
`SpecFileSource` と同じ命名パターンに揃え `SpecFileChangelogEntry` とする）。`apps/docs-vault/src/types.ts`
の `Spec` にも同様に追加し、`apps/docs-vault/src/loader.ts` の `specs` 生成処理（26-52行目）に
`changelog: s.changelog,` を1行追加する（他の任意フィールド `codeRefs`/`source` と全く同じパターン）。

自前 diff は Git や外部ライブラリを使わず、`packages/domain` に新設する純粋関数で行う（差分計算・表示
ロジックは Node・ブラウザどちらからも呼べる形にし、`freshness.ts`／`textDiff.ts` のような1機能1ファイル
構成に揃える）。

```typescript
// packages/domain/src/textDiff.ts

export type DiffLine = { type: "same" | "add" | "remove"; text: string };

/**
 * 行単位の最短差分（LCS ベース）。外部ライブラリを使わず自前実装する。
 * Spec 本文（Markdown、数百行程度）を想定したシンプルな O(N*M) 実装で十分な速度が出る。
 * 極端に大きい入力（行数が閾値超過）の場合は呼び出し側で計算自体をスキップする運用とする。
 */
export function diffLines(before: string, after: string): DiffLine[] {
  const a = before.split("\n");
  const b = after.split("\n");
  const n = a.length;
  const m = b.length;

  // LCS長のDPテーブル
  const dp: number[][] = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }

  // バックトレースして same/add/remove の行列を復元
  const result: DiffLine[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      result.push({ type: "same", text: a[i] });
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: "remove", text: a[i] });
      i++;
    } else {
      result.push({ type: "add", text: b[j] });
      j++;
    }
  }
  while (i < n) result.push({ type: "remove", text: a[i++] });
  while (j < m) result.push({ type: "add", text: b[j++] });

  return result;
}

/** diffLines を呼ぶ前のガード。行数が多すぎる場合に UI 側で diff 表示を省略する判定に使う。 */
export const DIFF_LINE_COUNT_LIMIT = 2000;
```

`packages/design-system/src/semantic.ts` に、既存の `specStatusColor`／`stepStatusColor` と同じ
パターンで diff 用の意味色を追記する（生の hex はこのファイルが SSoT であり、コンポーネント側は
必ずこの値経由で参照する）。

```typescript
// packages/design-system/src/semantic.ts への追記

/** 変更履歴の diff 行の意味色（docs-vault） */
export const diffLineColor = {
  add: "#16A34A",
  remove: "#DC2626",
} as const;
```

## 6. 画面・UXへの影響

方針は既存3企画と同じく「見たい人にだけ見える引き算設計」。`changelog` を持たない Spec（大半の
既存 Spec）では新しい UI 要素を一切増やさない。

### docs-vault

- **`SpecDetail.tsx`**: タブを `仕様書` / `フロー ({n})` の2つから `仕様書` / `フロー ({n})` /
  `履歴 ({n})` の3つに拡張する（`Tab` 型を `"content" | "flow" | "history"` に拡張）。`changelog`
  が空・未設定の Spec ではタブ自体を出さない（既存の2タブ構成のまま、UI が増えない）。
- **新規 `HistoryView`（`features/spec/HistoryView.tsx`）**: `changelog` を新しい順に並べたタイム
  ライン。各エントリは日付・`kind` の小ラベル・`summary`・（あれば）`affectedSections` のチップを表示。
  `contentSnapshot` を持ち、かつ直前のエントリも `contentSnapshot` を持つ場合のみ「差分を見る」
  トグルを出し、開くと `diffLines()` の結果を等幅フォントの diff 表示（追加行は `diffLineColor.add`
  の淡色背景、削除行は `diffLineColor.remove` の淡色背景）でレンダリングする。既存の `CodeRefsPanel`
  と同じ `rounded-app-sm border border-app-border bg-app-card` の枠を踏襲し、新規のコンテナ様式を
  増やさない。
- **`SpecDetail.tsx` ヘッダー**: `changelog` の中に、ローカル保存した最終閲覧日より新しいエントリが
  あれば、既存の「検証済み {commit}・{date}」の並びに「未読の変更 {N}件」を淡いラベルで添える
  （新規パネルは作らない。位置は既存の `source` 表示と同じ行）。履歴タブを開くと消える。
- **`SpecList.tsx`**: 未読の変更があるときのみ、行の右側（`TagBadge` の隣）に小さいアイコン
  （`lucide-react` の `History`。freshness-guard 企画が使う `Clock`/`AlertTriangle` とは別アイコンにし、
  「コードとの鮮度」と「本文の変更履歴」の異なるシグナルであることを視覚的にも区別する）を追加する。
  `changelog` が無い、または未読が無い Spec では何も表示しない。

### test-vault

影響しない。`TestCase`／`TestCaseList`／`TestCaseDetail` はいずれも本企画の変更対象外。

### 影響しない画面

- `FlowView`／`FlowCanvas`／`NodePanel`（フロー図関連） — `usecases` の diff は4章で明示的に
  スコープ外としたため無改修。
- `ScreenInfo.tsx`（url/queryParams 表示） — 変更なし。
- `CodeRefsPanel`（コード参照表示） — 変更なし。同じ見た目の枠を `HistoryView` が再利用するのみ。
- `FirstView.tsx` — 今回のスコープでは変更しない（「最近変更された Spec」のような横断ウィジェットは
  Phase 1〜3 リリース後、実データを見てから検討する。11章に記載）。

## 7. 段階的リリース計画

### Phase 1（S） — チェンジログを記録・表示できるようにする

- `packages/domain` に `ChangelogEntry`／`ChangelogEntryKind` を追加し、`Specification` に
  `changelog?` を追加。
- `schema.ts`／`types.ts`／`loader.ts` に対応するフィールドを追加（既存の `codeRefs` と同じ
  素通しパターン）。
- `SpecDetail.tsx` に「履歴」タブと `HistoryView`（`summary`/`date`/`kind` の一覧表示のみ、diff
  機能はまだ無し）を追加。
- この時点では著者が `changelog` を手書きで追記するのみで機能する。`contentSnapshot`／
  `affectedSections`／自動化スクリプトは含まない。Git の有無を問わず全 Spec に対して有効。

### Phase 2（M） — 自前 diff 表示と記録の半自動化

- `packages/domain/src/textDiff.ts`（`diffLines`）を追加。
- `record-spec-change.mjs` を新設し、`contentSnapshot` の取得・`changelog` への追記・
  `affectedSections` の自動判定を機械化する。
- `HistoryView` に「差分を見る」トグルと diff 表示を追加。
- `packages/design-system/src/semantic.ts` に `diffLineColor` を追加。
- Phase 1 で溜まった手書きエントリ（`contentSnapshot` 無し）は diff 非対応のまま summary のみ
  表示され続ける（後方互換、エラーにならない）。

### Phase 3（S） — 「前回読んでから」の未読表示と絞り込み

- `usePersistedState` ベースの既読管理（`docs-vault:lastSeenChangelogDate:<documentId>`）を追加。
- `SpecDetail` ヘッダーの未読バッジ、`SpecList` の `History` アイコンを追加。
- `HistoryView` に `affectedSections` での絞り込み（例:「受け入れ条件の変更のみ表示」）を追加。

### Phase 4（M、任意・依存あり） — Git 履歴からの入力補助

- `.claude/docs/2026_08_04_team-shared-vault.md` の Phase 1（プロダクト単位オプトイン共有）が
  実現し、かつ対象プロダクトの `specs/<projectId>/` が実際に Git 管理下に入ったプロダクトに限り、
  `record-spec-change.mjs` に `--from-git` オプションを追加する。指定すると、対象ファイルの
  直近のコミットメッセージ・コミット日を `summary`／`date` の初期値として提案する（著者はそれを
  そのまま使う／書き直す）。
- Git 管理下にないプロダクトでは Phase 1〜3 の手動運用のまま変わらず動作する（機能低下ではなく
  単なる入力補助の有無の差）。
- 本 Phase は `team-shared-vault` の進捗に依存するため、着手前に同企画の Phase 1 の状況を
  確認する（11章）。

各 Phase は単体でリリース可能。Phase 1 のみでも「変更履歴が読める」という核となる価値が成立する。

## 8. 成功指標

docs-vault にはアクセス解析基盤がなく、本企画でもサーバー側計測は追加しない。定性・手動観測ベース
とする。

- `changelog` を1件以上持つ Spec の割合が、リリース後の運用の中で増えていく（初回はほぼ0件からの
  立ち上がりを見る）。
- レビュー・引き継ぎの場で「この Spec、前から何が変わった？」という確認が、Slack 等の口頭・記憶
  頼みではなく docs-vault の履歴タブで完結するようになる（利用者ヒアリングで確認）。
- 受け入れ条件（Gherkin ブロック）が変更された際、`affectedSections` に「受け入れ条件（Gherkin形式）」
  が記録される頻度（＝変更が正しく検知・記録されているかの定点観測）。

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| 著者が `changelog` の記録を忘れる（＝`updatedAt` の更新忘れと同種のリスク） | `record-spec-change.mjs` を「`content` を編集したら実行する」運用としてドキュメント化する。強制ガード（CI・pre-commit）は4章で明示的にスコープ外とした通り導入しない |
| `contentSnapshot` を全エントリに持たせることによる `SpecFile` のデータ量増加 | Markdown 本文はもともと数KB程度で、エントリ数十件でも許容範囲と見積もるが、実データが増えた場合の圧縮・世代間引きは11章の未決事項として運用しながら判断する |
| diff 計算が大きな `content` に対して重くなる | `DIFF_LINE_COUNT_LIMIT` を超える場合は diff 計算をスキップし「本文が大きいため差分表示を省略」と表示するフォールバックを用意する |
| `HistoryView` の diff 表示追加で `SpecDetail` の情報密度が上がりすぎる | `changelog` が空の Spec ではタブごと非表示にする引き算設計を徹底し、diff 自体もデフォルト折りたたみにする |
| freshness-guard の鮮度バッジ（`aging`/`drifted`/`unverified`）と、本企画の「未読の変更」バッジが
  `SpecList` の同じ行に並び、情報過多になる | アイコンを明確に分離し（`History` vs `Clock`/`AlertTriangle`）、いずれも「例外時のみ表示」の
  引き算設計を共有する。両企画が同時期にリリースされる場合は、実装時に `SpecList` 行のレイアウトを
  一度合わせてレビューする |
| Phase 4 の Git 由来入力補助が、`team-shared-vault` のデータ形式（例えば `specId` 形式や
  リポジトリ構成）の変更と噛み合わなくなる | Phase 4 は `team-shared-vault` の実装が固まってから着手する順序を厳守し、本企画の Phase 1〜3 は
  その状況に関わらず独立して価値が出る設計にしてある |
| `record-spec-change.mjs` の `--write` がファイルを直接書き換えるため、既存の `content` を
  誤って壊す | `assign-document-ids.mjs --write` と同じ方式（`.backup/` への自動バックアップ）を踏襲し、
  書き込み前に dry-run 出力で確認できるようにする |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| `changelog` 未設定の Spec | 既存の Spec（`changelog` フィールドが無い）を開く | 「履歴」タブが表示されない。他の挙動に変化がない |
| `changelog` に1件のみ（`contentSnapshot` 無し） | 手書きで `summary`/`date`/`kind` のみ追記した Spec を開く | 履歴タブにエントリが1件表示され、「差分を見る」は出ない（比較対象が無いため） |
| `changelog` に2件以上、両方 `contentSnapshot` あり | `record-spec-change.mjs` で2回記録した Spec を開く | 隣接するエントリ間で「差分を見る」が出て、`diffLines()` の add/remove が正しくハイライトされる |
| `contentSnapshot` が前後で同一 | 意味のない再記録（本文を変えずに記録）をした場合 | diff 結果が全行 `same` になり、追加/削除行が出ない |
| 行数が `DIFF_LINE_COUNT_LIMIT` を超える | 巨大な `content` を持つ Spec で diff を要求する | 差分計算をスキップし、フォールバック文言が表示される。フリーズ・タイムアウトしない |
| `record-spec-change.mjs` の dry-run | `--write` を付けずに実行する | ファイルを書き換えず、追記予定のエントリ内容をコンソールに表示するのみ |
| `record-spec-change.mjs` の `--write` | 実行後にファイルを確認する | `.backup/` にバックアップが作成され、対象ファイルに `changelog` エントリが正しく追記される |
| `affectedSections` の自動判定 | 「受け入れ条件（Gherkin形式）」セクションのみを変更して記録する | `affectedSections` に該当見出しのみが記録され、他のセクション名は含まれない |
| 未読バッジの表示条件 | `changelog` の最新エントリの `date` が保存済みの最終閲覧日より新しい | SpecList・SpecDetail に未読バッジが出る。履歴タブを開くと消え、再訪しても出ない |

### 既存機能への影響（リグレッション）

| 対象 | 確認内容 | リグレッションリスクの理由 |
| --- | --- | --- |
| 検索・タグフィルター（`App.tsx` の `filteredSpecs`） | `changelog` 追加後も検索・タグ絞り込みが従来通り動く | フィルタ条件のロジックには触れていないが、`Spec` 型の変更を跨ぐため影響ゼロを確認する |
| ステータス（approved/review/draft）表示 | `SpecList`/`SpecDetail` のステータスドット・ラベルが変化しない | `status` フィールドは無改修。`changelog.kind: "status"` と混同していないか確認する（別フィールド） |
| フロービューア（`FlowView`/`FlowCanvas`） | ノード・エッジの表示、DAG レイアウトに変化がない | 本企画は `usecases` の diff を明示的にスコープ外としており、フロー描画ロジックには触れない |
| Markdown/Gherkin レンダリング（`MarkdownView.tsx`） | 既存の見出し・箇条書き・テーブル・Gherkin ハイライトの見た目が変わらない | `splitSections()` を `record-spec-change.mjs`（Node 側）でロジック流用するのみで、`MarkdownView.tsx`
  自体は無改修。念のため import 経路が二重実装にならないよう確認する |
| コード参照パネル（`CodeRefsPanel`） | 既存の「コード参照」表示の位置・内容が変わらない | `HistoryView` が同じ見た目パターンを再利用するのみで、`CodeRefsPanel` 自体は無改修 |
| 「検証済み {commit}・{date}」表示（`spec.source`） | Phase 3 の未読バッジ追加後も、既存の表示文言・位置が変わらない | 同じヘッダー行に要素を追加するため、`spec.source` が無い Spec でヘッダーの折り返しが崩れないか確認する |
| プロダクト切り替え（`switchProject`） | プロダクトを切り替えた際、未読バッジの判定が新しいプロダクトの `changelog`／保存済み既読日で
  正しく再計算される | `usePersistedState` のキーが `documentId` 単位のため、プロダクト間でキーが混線しないか確認する |
| `verify:ids`（`assign-document-ids.mjs --verify`） | `changelog` フィールド追加後も `documentId` の重複・欠落検証が従来通り通る | `Specification` 型変更に伴う import 循環・型エラーがないか `pnpm typecheck` で確認する |
| `check-spec-drift.mjs` の既存動作 | 新スクリプト追加後も、既存のコード側ドリフト検知が従来通り動く | 別ファイルとして新設するため直接の依存はないが、`project.ts` の読み込みロジックを流用する場合は
  重複実装によるロジックのズレに注意する |

### レスポンシブ（768px境界）

- モバイル幅で「履歴」タブが `仕様書`/`フロー` タブと並んだ際に、タブ行が折り返さず横並びを維持
  できるか確認する（3タブ化によるタブ行の幅増加）。
- モバイルの `HistoryView` で、diff 表示（等幅フォントの長い行）が横スクロールを閉じ込めて
  ページ全体の横スクロールを誘発しないか確認する。
- `SpecList` の未読アイコン（`History`）がモバイルカードでも `TagBadge` と重ならず表示されるか
  確認する（`SpecList.tsx` の既存 flex レイアウトに1要素追加する変更のため）。

### データ整合性

- `changelog` が `undefined`／空配列／要素ありのいずれでもロード時に例外を投げないこと
  （`loader.ts` の素通しパターンはこれを満たすはずだが確認する）。
- `contentSnapshot` を持たないエントリが `changelog` の途中に混在していても（Phase 1 由来の
  手書きエントリと Phase 2 由来のスナップショット付きエントリが同一 Spec 内に共存する場合）、
  diff 表示側が「比較対象なし」を正しく判定してクラッシュしないこと。
- `record-spec-change.mjs` が既存の `documentId`／`codeRefs`／`source`／`usecases` など他の
  フィールドを一切変更せずに `changelog` のみへ追記していること（書き込み前後で diff を取り、
  意図しないフィールドの変化がないことを確認する）。
- フローのノード座標重複なし・DAG 成立という既存のデータ整合性ルールに、本企画は一切触れていない
  ことを確認する（4章でスコープ外と明示した通り）。

### デザインシステム整合

- 追加する `diffLineColor`（`packages/design-system/src/semantic.ts`）が SSoT に集約され、
  `HistoryView` 側で生のカラーコードを直書きしていないこと。
- 履歴タブ・diff 表示に使う角丸・フォント・枠線が既存の `app-*` クラスまたは CSS 変数経由であり、
  独自の値を新設していないこと（`CodeRefsPanel` と同じクラスの再利用で担保する）。
- `History` アイコンなど新規アイコンは既存で import 済みの `lucide-react` から調達し、新規
  パッケージを追加していないこと。

### 環境制約

- 未読管理が `usePersistedState`（`docs-vault:` 名前空間）経由のみで行われ、生の
  `localStorage`/`sessionStorage` 直叩きを新たに追加していないこと。
- `diffLines()`・`record-spec-change.mjs` のいずれも外部ライブラリに依存せず、Node 標準機能と
  自前実装のみで完結していること（`package.json` に新規依存が増えていないこと）。
- `record-spec-change.mjs` が Git の有無に依存せず動作すること（Git 管理下にない Spec ファイルに
  対しても正常に実行できることを確認する。これは 1-4 節で述べた前提条件そのものへの回帰テスト）。

## 11. 未決事項（レビューで判断したいこと）

1. **`changelog` の記録粒度**: 「1回の編集セッションごとに1件」なのか「意味のあるまとまりごとに
   1件」なのか、著者の運用ルールとして明文化する必要があるか。粒度がバラバラだと未読件数や
   `affectedSections` フィルタの実用性が下がる可能性がある。
2. **`contentSnapshot` のデータ量が実際にどこまで増えるか**: Phase 2 導入後、実際の Spec で
   エントリ数と1エントリあたりのサイズを計測し、9章で挙げた「過去 N 件のみ保持」等の最適化が
   本当に必要かを判断したい。
3. **Phase 4（Git 由来入力補助）の着手時期**: `team-shared-vault` 企画の Phase 1 の実現・
   オプトイン状況を見てから着手する方針でよいか。それとも Phase 4 自体の必要性を「手動記録で
   十分」として見送る判断もありうるか、運用実績を見てから改めて判断したい。
4. **`FirstView.tsx` への「最近変更された Spec」ウィジェット追加の要否**: 6章で今回のスコープ外
   としたが、Phase 1〜3 のリリース後、実際の `changelog` の蓄積量を見てから追加要否を判断したい。
5. **`kind: "flow"` の実運用上の見え方**: フロー変更を diff なしの `summary` のみで説明する設計で
   十分な情報量になっているか、実際にフロー図を変更した Spec で運用しながら確認したい。不十分で
   あれば、`usecases` の「変更されたノード数」程度の粗い集計だけを添える軽量な拡張を将来検討する
   余地があるか、レビューで方向性を確認したい。
