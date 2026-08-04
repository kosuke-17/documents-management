# 企画: 仕様鮮度インジケーター（Spec Freshness Guard）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-04 |
| テーマ | 仕様の鮮度管理とコード乖離検知 |
| 想定規模 | M（Phase 1 単体は S、Phase 2 を含めて M） |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

SpecVault の Spec（`packages/domain/src/specification.ts`）は、コードとの対応を示す
2 つの任意フィールドを持つ。

- `codeRefs?: CodeRef[]` — この Spec が参照するソースコード上のファイル
- `source?: SpecificationSource` — 最後にコードと突き合わせて検証した `commit` と `verifiedAt`

この情報を使って実際にドリフト（Spec とコードの乖離）を検知する仕組みはすでに存在する。
`scripts/check-spec-drift.mjs` は、`project.ts` の `repo.path` を基点に `codeRefs` の各パスが
`source.commit..HEAD` の間で変更・削除されていないかを `git diff` で調べ、再検証が必要な Spec を
一覧化する。乖離が見つかった場合の修正フローも `.claude/skills/verify-spec/SKILL.md` として定義済みで、
`codeRefs` と `source` を実態に合わせて更新する。

つまり「検知」と「修正」の仕組みは両方すでにある。欠けているのは **その結果を docs-vault アプリ上で
見えるようにすること** である。具体的な欠落は以下の 3 点。

1. **`check-spec-drift.mjs` はローカルで手動実行する CLI に閉じている。** 標準出力に結果を吐くだけで、
   アプリ側のどこにも結果が反映されない。実行を忘れれば、その Spec の鮮度情報は永遠に更新されない。
2. **`source` が無い Spec が「何も表示されない」状態になる。** `apps/docs-vault/src/features/spec/SpecDetail.tsx`
   の見出し部分は `spec.source ? <検証済み表示> : null` という分岐で、`source` が未設定なら何のヒントも
   出ない。同梱サンプル `apps/docs-vault/specs/aurora/auth-flow.ts` 自体が `status: "approved"`（承認済み）
   でありながら `source` を持たない。「承認済み」という強い信頼シグナルと「一度もコード検証されていない」
   という事実が UI 上で見分けられない。
3. **`SpecList`（`apps/docs-vault/src/features/spec/SpecList.tsx`）のステータスドットは `spec.status`
   （approved / review / draft）のワークフロー状態のみを示す。** これは著者が手で設定する主観的なレビュー状態
   であり、コードとの一致を保証しない。「approved だが 8 ヶ月コードと突き合わせていない」Spec と
   「approved かつ先週検証済み」の Spec が、一覧上では同じ緑ドットに見える。

この状態が続くと、`status: approved` という表示だけを信じて古い仕様書を参照してしまうリスクがある。
これは「仕様書が無いよりコストが高い」という、鮮度管理不在プロダクトに共通する典型的な事故パターンである。

## 2. 誰の、どんな痛みか

- **PM / QA**: `apps/docs-vault/docs/product-spec/information-architecture.md` が定義する情報優先度でも
  「ステータスは仕様の信頼度を示す」とされているが、実際のステータスはコード追随を保証しない。QA が
  「承認済みだから正しいはず」と信じて受け入れ条件（Gherkin）をそのままテストに起こすと、
  `extract-testcases` スキル経由で古い受け入れ条件がテストケース化されてしまう。
- **開発者**: `verify-spec` スキルを能動的に思い出して実行しない限り、Spec の鮮度は上がらない。
  「そろそろ検証が必要な Spec はどれか」を知る手段が `check-spec-drift.mjs` の手動実行しかなく、
  日常のブラウジング（docs-vault を開いて読む）の中では一切わからない。
- **新しく仕様書を読むメンバー**: そもそも `source` を一度も設定していない Spec が大半（サンプルの
  aurora spec がまさにそう）であり、その Spec が「未検証」なのか「検証不要なくらい安定している」のか
  区別できない。

## 3. 提案（To-Be）

Spec ごとに **鮮度（Freshness）** という、`status`（ワークフロー状態）とは独立した軸を新設し、
docs-vault アプリ上でひと目でわかるようにする。

鮮度は 4 段階とする。

| レベル | 意味 |
| --- | --- |
| `fresh` | `source` があり、検証から一定期間内（既定 90 日）で、コード変更も未検知 |
| `aging` | `source` はあるが検証から一定期間を超えている（ドリフトレポート未取得、または未検知） |
| `drifted` | `check-spec-drift.mjs` が生成するレポートにより、`codeRefs` の変更・欠落を実際に確認済み |
| `unverified` | `source` が一度も設定されていない（＝コードとの突き合わせ実績なし） |

判定は **既存データだけで完結する時間ベースの判定（Phase 1）** と、**`check-spec-drift.mjs` が出す
実際の差分情報（Phase 2）** の二層構造にする。ブラウザ上の docs-vault は任意のローカル git リポジトリに
アクセスできないため、実コード差分の検知は引き続き Node スクリプト側の責務とし、アプリはその結果を
「読み込んで表示するだけ」に徹する。この分離により、Phase 1 だけでも `repo.path` 設定の有無に関わらず
価値が出る。

## 4. スコープ

### やること

- Spec の鮮度を `source.verifiedAt` からの経過日数で機械的に判定する純粋関数を `packages/domain` に追加する。
- `apps/docs-vault` の Spec 詳細ヘッダーと一覧に、鮮度を表す最小限の表示を追加する（既存の
  「検証済み {commit}・{date}」表示を拡張する形。新規パネルは作らない）。
- `check-spec-drift.mjs` を拡張し、コンソール出力に加えて機械可読なドリフトレポート
  （`specs/<projectId>/drift-report.json`）を出力できるようにする。
- `loader.ts` にドリフトレポートの読み込みを追加し、存在すれば `drifted` 判定に使う。存在しなければ
  Phase 1 の時間ベース判定にフォールバックする。
- 「要確認のみ」表示するフィルタを一覧に追加する。

### やらないこと（意図的に外すもの・理由つき）

- **鮮度チェックの自動実行（cron・pre-commit・CI 組み込み）**: このリポジトリに常駐実行基盤がある前提が
  取れていない。まずは `verify-spec` と同様に「手動で明示的に走らせる」運用に揃える。CI 連携は
  導入判断がついてから別企画とする（11章の未決事項に記載）。
- **ブラウザから直接 git 差分を取る／ネットワーク越しにリポジトリを覗く**: `verify-spec` skill の前提
  「検証はローカルにチェックアウト済みのコードを直接読んで行う。ネットワークアクセスやリモート取得は
  行わない」と同じ理由に加え、docs-vault は Vite の静的フロントエンドでありサーバーを持たない。
  ドリフト検知は今後も Node スクリプト（オフブラウザ）の責務のまま維持する。
- **鮮度に基づく自動修正・自動 codeRefs 更新**: `verify-spec` skill が明記する「新しい画面や機能の追加は
  しない」と同種の原則で、鮮度チェックも「コードを読んで判断する」工程を人間（または `verify-spec` 実行）
  に残す。AI が自動で `content` を書き換えることはしない。
- **鮮度の永続的な履歴管理（いつ fresh から aging に変わったか等のログ）**: `product-spec/README.md` が
  明記するスコープ外方針（変更履歴・DB永続化）を踏襲する。鮮度は「今の状態」のスナップショット表示に限る。
- **閾値のユーザー設定 UI（90 日を画面から変更できるようにする）**: 現時点でニーズが確認できていない。
  定数として 1 箇所に集約し、将来設定化しやすい形にはしておくが、設定画面は作らない。
- **`status`（approved/review/draft）の意味変更や統合**: 鮮度はワークフロー状態とは別軸として追加する。
  既存の `status` の意味・表示・データ構造には一切手を入れない（デグレ回避を最優先する）。

## 5. 想定データモデル / 型の変更

`packages/domain` に既存の `document.ts` / `specification.ts` / `project.ts` と並ぶ形で
`freshness.ts` を新設する。**`Specification` 型自体（`source` / `codeRefs`）は変更しない** —
鮮度は Specification の既存フィールドから導出する派生値であり、Spec 作者が手で書く `SpecFile`
（`apps/docs-vault/src/schema.ts`）にも新規フィールドを追加しない。

```typescript
// packages/domain/src/freshness.ts

import type { CodeRef, SpecificationSource } from "./specification";

export type FreshnessLevel = "fresh" | "aging" | "drifted" | "unverified";

export type FreshnessReasonCode =
  | "no_source"        // source が一度も記録されていない
  | "within_threshold" // verifiedAt が閾値内
  | "past_threshold"   // verifiedAt が閾値超過（ドリフトレポートなし、または未検知）
  | "code_changed"     // codeRefs のいずれかが commit 以降に変更された
  | "code_missing";    // codeRefs のパスがコード上に見つからない

export type Freshness = {
  level: FreshnessLevel;
  reason: FreshnessReasonCode;
  /** aging / drifted の場合、verifiedAt からの経過日数 */
  daysSinceVerified?: number;
  /** drifted の場合、変更・欠落が検知された codeRefs.path の一覧 */
  changedPaths?: string[];
};

/** Spec 横断で 1 つの JSON にまとめる、check-spec-drift.mjs の出力形式。 */
export type DriftReportEntry = {
  documentId: string; // Specification.documentId
  changedPaths: string[];
};

export type DriftReport = {
  /** レポート生成日（YYYY-MM-DD）。UI 側で「この鮮度情報自体がいつ時点か」を示すために使う。 */
  generatedAt: string;
  entries: DriftReportEntry[];
};

const DEFAULT_THRESHOLD_DAYS = 90;

/**
 * Spec の source / codeRefs と、あれば対応するドリフトレポートのエントリから
 * 現在の鮮度を判定する純粋関数。ブラウザ・Node どちらからも呼べる（git 等の
 * I/O を持たない）。
 */
export function computeFreshness(
  spec: { source?: SpecificationSource; codeRefs?: CodeRef[] },
  driftEntry: DriftReportEntry | undefined,
  today: Date,
  thresholdDays: number = DEFAULT_THRESHOLD_DAYS,
): Freshness {
  if (!spec.source) {
    return { level: "unverified", reason: "no_source" };
  }

  const daysSinceVerified = diffInDays(today, new Date(spec.source.verifiedAt));

  if (driftEntry && driftEntry.changedPaths.length > 0) {
    return {
      level: "drifted",
      reason: "code_changed",
      daysSinceVerified,
      changedPaths: driftEntry.changedPaths,
    };
  }

  if (daysSinceVerified > thresholdDays) {
    return { level: "aging", reason: "past_threshold", daysSinceVerified };
  }

  return { level: "fresh", reason: "within_threshold", daysSinceVerified };
}

function diffInDays(a: Date, b: Date): number {
  return Math.floor((a.getTime() - b.getTime()) / 86_400_000);
}
```

`packages/domain/src/index.ts` に型と `computeFreshness` を追記する（既存の `documentId.ts` の
エクスポート方式に揃える）。

`scripts/check-spec-drift.mjs` は既存のコンソール出力ロジックはそのまま残し、
`--json` オプション（または常時）で `DriftReport["entries"]` に相当する配列を組み立てて
`apps/docs-vault/specs/<projectId>/drift-report.json` に書き出す処理を追加する。
既存の `staleRefs` 計算（`fileChangedSince`）をそのまま流用できるため、検知ロジックの二重実装は発生しない。

`apps/docs-vault/src/loader.ts` は次の 1 ブロックを追加する（既存の `projectModules` /
`specModules` の glob パターンと同じ書き方に揃える）。

```typescript
const driftReportModules = import.meta.glob<{ default: DriftReport }>(
  "../specs/*/drift-report.json",
  { eager: true },
);

export const driftReports: Record<string, DriftReport> = Object.fromEntries(
  Object.entries(driftReportModules).map(([path, mod]) => {
    const projectId = path.replace("../specs/", "").replace("/drift-report.json", "");
    return [projectId, mod.default];
  }),
);
```

`drift-report.json` はハンドオーサリングされる Spec ファイルではなく生成物なので、`aurora` 以外の
`specs/` 配下がすでに `.gitignore` されている扱いに準じて、リポジトリには含めない（`aurora` は
`repo.path` を持たないため生成対象外のまま）。

## 6. 画面・UXへの影響

**方針**: 「fresh のときは何も足さない」を徹底する。すでに `product-spec/ui-review-and-next-steps.md`
が指摘してきた通り、現行 UI は情報密度を絞ることを大事にしてきた。すべての Spec に鮮度バッジを常時表示すると
一覧が賑やかになりすぎるため、**例外（fresh 以外）のときだけ視覚的なシグナルを足す** 引き算設計にする。

- **`SpecDetail.tsx` ヘッダー**: 既存の `spec.source ? <検証済み表示> : null` 分岐を、鮮度 4 段階の分岐に
  拡張する。
  - `fresh`: 現状の「検証済み {commit}・{date}」表示のまま（変更なし）。
  - `aging`: 同じ位置に経過日数を添えてトーンだけ変える（例: 「検証済み {commit}・{date}（92日経過）」を
    `specStatusColor.review` 相当のオレンジで）。
  - `drifted`: 「⚠ コード変更を検知（{件数}件）」を赤系で表示し、ホバー/クリックで `changedPaths` の
    一覧を見せる。
  - `unverified`: 現状「何も出ない」場所に「未検証」という淡いグレーラベルを新たに出す。ここが
    このアップデートで最も価値が出る変更 — 今まで沈黙していた大半の Spec に初めてシグナルが付く。
- **`SpecList.tsx` の一覧行**: 既存のステータスドット（`status.color`）はそのまま維持し、
  `fresh` のときはアイコンを追加しない。`aging` / `drifted` / `unverified` のときだけ、タイトルの右側
  （タグバッジの並び）に小さいアイコン（例: `lucide-react` の `AlertTriangle` / `Clock`）を 1 つ追加し、
  ホバーで理由を表示する。モバイルカードでも同じ考え方で追加する。
- **一覧の絞り込み**: `App.tsx` の `filteredSpecs` に、検索・タグに続く 3 つ目のフィルタ条件として
  「要確認のみ」トグルを追加する（`level !== "fresh"`）。UI は `FirstView.tsx` のタグボタンと同じ見た目の
  トグルチップにし、新規コンポーネントは作らない。
- **`FirstView.tsx`**: 今回のスコープでは変更しない（件数内訳の追加は 7 章 Phase 3 で検討、確定はしない）。
- 色は新規に `packages/design-system/src/semantic.ts` の `specStatusColor` と同じパターンで
  `freshnessColor = { fresh: ..., aging: ..., drifted: ..., unverified: ... }` を追加し、
  コンポーネント側は必ずこの値または対応する `app-*` クラス経由で参照する（生の hex 直書き禁止を厳守）。

## 7. 段階的リリース計画

### Phase 1（S） — 時間ベースの鮮度をアプリに出す

- `packages/domain/src/freshness.ts` 追加（`driftEntry` は常に `undefined` で呼ぶ）。
- `freshnessColor` を `semantic.ts` に追加。
- `SpecDetail.tsx` ヘッダーの鮮度表示、`SpecList.tsx` の非 fresh アイコンを実装。
- ドリフトレポートも `repo.path` 設定も不要。既存データ（`source.verifiedAt` の有無・日付）だけで
  「一度も検証されていない Spec」「検証から時間が経った Spec」が可視化される。単体でリリース可能で、
  最大の課題（1章の 2, 3）を即座に解消する。

### Phase 2（M） — 実コード差分を鮮度に反映する

- `check-spec-drift.mjs` に `drift-report.json` 出力を追加。
- `loader.ts` にレポート読み込みを追加し、`computeFreshness` に実データを渡して `drifted` を有効化。
- `verify-spec` skill の Step 4（`source` 更新）の説明に「次回 `check-spec-drift.mjs` 実行時に
  fresh へ戻る」旨を一文追記する。
- `repo.path` が設定されているプロジェクトでのみ効果が出る。11 章の未決事項で、現状どれだけの
  プロジェクトが `repo.path` を設定しているか確認してから着手する。

### Phase 3（S） — 発見体験の仕上げ

- 「要確認のみ」フィルタトグルを一覧に追加。
- （任意）`FirstView.tsx` の件数表示に鮮度内訳を追加するかは、Phase 1/2 のリリース後の実際の
  Spec 件数・鮮度分布を見てから判断する。

各 Phase は単体でリリース判断可能。Phase 1 のみで PR を切ることを推奨する。

## 8. 成功指標

docs-vault にはアクセス解析やテレメトリの基盤がなく、今回もサーバー側計測機能は追加しない
（スコープ外の DB・常駐サーバーに触れないため）。したがって指標は定性・手動観測ベースとする。

- `verify-spec` の実行頻度が増える（`source.verifiedAt` の更新頻度をリポジトリ上で定点観測できる）。
- 新規に追加される Spec のうち `unverified` のまま長期間放置される件数が減る。
- レビュー・QA の場で「この Spec、鮮度どうなってる？」という確認が、口頭ヒアリングやコードリーディング
  ではなく docs-vault 画面上で完結するようになる（利用者ヒアリングで確認）。

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| `repo.path` 未設定のプロジェクトが多いと Phase 2 の投資対効果が低い | Phase 1 を時間ベースで独立価値を出せる設計にしてあるため、Phase 2 は着手前に実態を確認してから判断する（11章） |
| `drift-report.json` が生成されたまま古くなり、「レポート自体の鮮度」が誤情報化する | `DriftReport.generatedAt` を持たせ、UI 側で「コード差分チェック: {generatedAt} 時点」を明示する。将来的にレポート自体が古い場合は `drifted` 判定を弱めて `aging` にフォールバックする拡張も検討可能（今回はスコープ外、11章） |
| 閾値 90 日が業務ドメインに合わない Spec がある（例: めったに変わらない画面） | 定数を 1 箇所（`freshness.ts`）に集約し、閾値変更はコード 1 行で済むようにしておく。値自体の妥当性は運用しながら見直す |
| 既存の「検証済み {commit}・{date}」表示を壊す | 置き換えではなく分岐拡張として実装し、`fresh` 時は現状の見た目を完全に維持する |
| `SpecList` 行にアイコンを追加してモバイルカードのレイアウトが崩れる | 768px 境界での表示確認をテスト観点に含める（10章） |
| `drift-report.json` の `documentId` が Spec 側と食い違う（リネーム・削除後の残骸） | `computeFreshness` 呼び出し側で該当 `documentId` が現存 Spec 一覧に無ければ単に無視する（例外を投げない） |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 期待結果 | 理由 |
| --- | --- | --- |
| `source` なし | `unverified` と判定される | 未検証 Spec を可視化する本企画の核 |
| `source` ありで `verifiedAt` が今日 | `fresh`、`daysSinceVerified: 0` | 直近検証の Spec を誤って aging 扱いしない |
| `verifiedAt` がちょうど閾値（90日）ぴったり | `fresh`（`> thresholdDays` のみ超過扱い） | 境界値の off-by-one を防ぐ |
| `verifiedAt` が閾値+1日 | `aging` | 閾値超過の判定が正しく効く |
| ドリフトレポートに一致する `documentId` があり `changedPaths` が空配列 | `drifted` にならず、時間ベース判定にフォールバックする | 「エントリはあるが差分なし」を誤検知しない |
| ドリフトレポートに `changedPaths` が 1 件以上 | `drifted`、`changedPaths` が UI に表示される | コード変更の実検知が最優先シグナルであること |
| `drift-report.json` が存在しないプロジェクト | Phase 1 の時間ベース判定にフォールバックし、読み込みエラーにならない | `repo.path` 未設定プロジェクト（大半）で壊れないことが必須 |
| `codeRefs` が空配列 or 未設定で `source` はある | 時間ベースの `fresh`/`aging` 判定のみ行われる | コード参照がなくても判定自体はクラッシュしない |

### 既存機能への影響（リグレッション）

| 対象 | 確認内容 | リスク理由 |
| --- | --- | --- |
| 検索（`App.tsx` の `filteredSpecs`） | タイトル・カテゴリ・タグでの絞り込みが従来通り動く | フィルタ条件に「要確認のみ」を追加する変更が既存条件と AND で正しく合成されているか |
| タグフィルター | タグ選択の挙動・件数表示が変わらない | 同上、フィルタロジックの共存箇所 |
| ステータス（approved/review/draft）表示 | `SpecList` のステータスドット・`SpecDetail` のステータスラベルの色・文言が変化しない | 鮮度と混同されないよう、既存の `statuses`（`constants.ts`）ロジックに一切触れていないことを確認 |
| フロービューア（`FlowView` / `FlowCanvas`） | ノード・エッジの表示、DAG レイアウトに変化がない | 本改修はフロー機能に触れないが、Spec 型変更（無し）を跨ぐ改修のため影響ゼロを確認する |
| Markdown / Gherkin レンダリング（`MarkdownView`） | 表示内容・ハイライト色に変化がない | `content` フィールドは無改修のため回帰しないはずだが確認する |
| プロダクト切り替え（`switchProject`） | プロジェクト間でドリフトレポートが正しく切り替わる（他プロジェクトのレポートを誤って参照しない） | `driftReports` を `projectId` キーで引く実装のため、キー不一致でのフォールバック確認が必要 |
| `spec.source` がある既存表示（「検証済み {commit}・{date}」） | `fresh` 判定時に文言・位置が変わらない | Phase 1 が唯一手を入れる既存 UI 要素であり、最も回帰リスクが高い箇所 |
| `verify-spec` スキルの Step 4/5 | `codeRefs` / `source` 更新後、型チェック（`tsc --noEmit`）が通る | `Specification` 型自体は無変更のため通るはずだが、`freshness.ts` 追加による import 循環がないか確認 |

### レスポンシブ

- 768px 境界の前後で、`SpecList` の非 fresh アイコンがモバイルカード / PC サイドバー行の双方で
  レイアウト崩れ（テキスト折り返し・アイコンの重なり）を起こさないことを確認する。
- モバイルの `SpecDetail` ヘッダーで、鮮度表示が既存の更新日・ステータス表示と横並びになった際に
  折り返し・はみ出しが発生しないことを確認する（`isMobile` 分岐で非表示にしている要素との整合）。

### データ整合性

- `drift-report.json` の `entries[].documentId` が、対応プロジェクトの実 Spec 群に存在しない値を
  含んでいてもロード時に例外を投げず無視されること。
- `assertUniqueDocumentIds`（`packages/domain/src/documentId.ts`）など既存のロード時検証が、
  `freshness.ts` 追加後も従来通り Spec 側の重複・形式不正を検出し続けること（`freshness.ts` は
  Spec 自体の形状に手を入れないため影響しないはずだが確認する）。
- フローのノード座標重複・DAG 成立チェックなど既存のデータ整合性ルールには本企画は触れていないことを確認する。

### デザインシステム整合

- 追加する `freshnessColor` が `packages/design-system/src/semantic.ts` に集約され、
  コンポーネント側で生のカラーコードを直書きしていないこと。
- 鮮度表示に使う角丸・フォントが既存の `app-*` クラス／CSS 変数経由であり、独自の値を作っていないこと。

### 環境制約

- `drift-report.json` の読み込みが `import.meta.glob` 経由の静的インポートであり、`fetch` や
  `localStorage`/`sessionStorage` を新たに使っていないこと。
- 新規の外部ライブラリ（アイコン以外）を追加していないこと（アイコンは既存依存の `lucide-react` を流用）。

## 11. 未決事項（レビューで判断したいこと）

1. **Phase 2 着手前に、実際に `repo.path` を設定しているプロジェクトがどれだけあるかを確認したい。**
   ほぼゼロであれば Phase 2 の優先度を下げ、Phase 1 + Phase 3 のみで一区切りとする判断もあり得る。
2. **鮮度の閾値（既定 90 日）は誰が・どの基準で決めるべきか。** プロダクトによって「コードが変わる頻度」の
   感覚が違う可能性があり、一律の定数で運用を始めてよいか PdM 目線でも判断が割れる余地がある。
3. **`drift-report.json` の生成をいつ・誰が実行する運用にするか。** `verify-spec` と同様に完全手動でよいか、
   それとも `pnpm check:drift` のような npm script 化だけは Phase 2 に含めるか（CI 組み込みは今回スコープ外
   として明確に外したが、script 化自体は軽微なので Phase 2 に含めてよいか確認したい）。
