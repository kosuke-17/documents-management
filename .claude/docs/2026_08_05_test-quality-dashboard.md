# 企画: テスト実行結果の集約とプロジェクト品質ダッシュボード（Test Quality Dashboard）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-05 |
| テーマ | テスト実行結果の集約とプロジェクト品質ダッシュボード |
| 想定規模 | M（Phase 1+2 単体は S 相当、Phase 3 を含めて M） |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

### 1-1. 実行履歴は TestCase 単体の中に閉じており、プロジェクトを俯瞰する画面が無い

`TestCase.runs: TestRun[]`（`packages/domain/src/testcase.ts` 34-57行目）は `overallStatus` /
`scenarioResults` / `runAt` を持つ実行履歴だが、これを見られる場所は
`apps/test-vault/src/features/tests/TestRunHistory.tsx` の「履歴」タブただ一つである。
このタブは `TestCaseDetail.tsx`（185-191行目）が `activeTab === "history"` のときにレンダリングし、
`current`（選択中の 1 件の TestCase）の `runs` しか渡されない。つまり「このプロジェクトのテストが
いま何件通っているか」を知るには、テストケースを 1 件ずつ開いて履歴タブに切り替える作業を件数分
繰り返すしかない。

### 1-2. 一覧のステータス表示は「テストが通っているか」ではなく「人がチェックしたか」

`apps/test-vault/src/features/tests/TestCaseList.tsx` の `caseStatus()`（71-92行目）は、カードの
色ドットとラベル（完了 / 実行中 / 未実行）を次のロジックで決めている。

```typescript
// TestCaseList.tsx 71-92行目
function caseStatus(c: TestCase): { label: string; color: string; none: boolean } {
  const scs = getScenarios(c.gherkin).filter((s) => s.steps.length + s.background.length > 0);
  const total = scs.length;
  const checked = new Set(c.checkedIds ?? []);
  const done = scs.filter((s) => checked.has(s.id)).length;
  if (total > 0 && done === total) return { label: "完了", ... };
  if (done > 0) return { label: "実行中", ... };
  return { label: "未実行", ... };
}
```

`checkedIds` はチェックボックスで確認済みにしたシナリオの id 集合であり（後述 1-3 参照）、
`TestCase.runs` や `overallStatus` を一切参照していない。**一覧レベルでは、そもそも
「fail（落ちている）」という概念自体が存在しない**。落ちているテストも、まだ一度も確認していない
テストも、どちらも同じ「未実行」ドットになる。

### 1-3. UI からは、そもそも「失敗した」という実行結果を記録する手段が存在しない

`apps/test-vault/src/App.tsx` の `checkScenario`（268-278行目）と `checkAll`（280-292行目）を見ると、
チェックボックスの操作は次の 2 状態しか作れない。

```typescript
// App.tsx 268-278行目
const checkScenario = (scId: string) => {
  const sc = scenariosRef.current.find((s) => s.id === scId);
  if (!sc || sc.steps.length === 0) return;
  const checked = scenarioStatus(sc.steps) === "pass";
  const nextStatus: StepResult["status"] = checked ? "pending" : "pass";
  const next = scenariosRef.current.map((s) =>
    s.id === scId ? { ...s, steps: s.steps.map((st) => ({ ...st, status: nextStatus })) } : s,
  );
  setScenariosSynced(next);
  if (!checked) saveRun("scenario", [toScenarioResult(next.find((s) => s.id === scId)!)]);
};
```

`nextStatus` は `"pass"` か `"pending"` のいずれかにしかならず、`saveRun` が呼ばれるのは
「未チェック → チェック（pass）」に変わる瞬間だけである。`checkAll`（280-292行目）も同型。
`GherkinEditor.tsx` の `CheckBox` コンポーネント（72-131行目）も「未チェック / 一部チェック /
チェック済み」の3見た目しか持たず、fail を表す見た目は存在しない。

一方、`apps/test-vault/src/constants.ts` の `rollupRunStatus`（50-54行目）は
`fail === 0 ? "pass" : pass === 0 ? "fail" : "partial"` という式で `overallStatus` を決める。
チェック操作で作られる `ScenarioResult` は全ステップが常に `"pass"` に一括変更されたものなので、
**この式に `"fail"` を返させる入力を、現在の UI 操作は一度も作り出さない**。`TestRunHistory.tsx`
自体は `fail`/`partial` の色分け表示ロジック（`StepDot` の `✕` 表示、`runStatusColor` 参照）を
ちゃんと持っている（10-30行目、149行目）ため、表示側は fail に対応済みだが、入力側がそこに
到達する経路を持たない。

現状 `overallStatus: "fail"` が画面に出るとすれば、それは `apps/test-vault/testcases/<project>/<file>.ts`
の `TestCaseFile.runs`（`schema.ts` 30-48行目の `TestRunFile[]`）に人間が直接データとして書き込んだ
場合のみである。これは「テストを実行した結果」ではなく「静的なサンプルデータ」に近い。

### 1-4. 実行結果の永続化がそもそも存在しない — ブラウザのセッションを跨げない

これが最も影響の大きい発見である。`App.tsx` 108行目:

```typescript
const [testcases, setTestcases] = useState<TestCase[]>(initialTestcases);
```

`doSave`（231-245行目）・`saveRun`（247-263行目）・`checkScenario`・`checkAll` は、いずれも
`setTestcases(...)` で React の state を更新するだけで、`fetch` も `fs` も `localStorage` も
呼んでいない（`apps/test-vault/src` 全体を `writeFile`/`localStorage` で検索しても該当なし）。
`apps/test-vault/src/hooks/` には `useIsMobile.ts` しか無く、docs-vault が持つ
`usePersistedState.ts`（`apps/docs-vault/src/hooks/usePersistedState.ts`）に相当するフックが
test-vault には存在しない。

一方 `.claude/skills/extract-testcases/SKILL.md` の 90行目は、生成する `TestCaseFile` の
`runs` フィールドについて次のように明記している。

> `runs` | **含めない**（実行履歴は空。UI 上でテスト実行すると追加される）

つまりこのスキル自身のドキュメントは「UI で実行すれば履歴が追加され、それが残る」ことを前提に
書かれているが、実装は「ブラウザタブを閉じる（またはリロードする）と全て消える」という真逆の
挙動をする。`initialTestcases`（`loader.ts` 1-13行目の `import.meta.glob` によるビルド時 eager
import）が読み込む `runs` は、`TestCaseFile.runs` に人間が手書きした静的な初期値のみであり、
実行時に追加された履歴はどこにも書き戻されない。

この結果、今日時点で「いま何件が pass / fail / 未実行か」は **恒常的な事実として存在せず**、
「このブラウザタブを開いてから今までの間だけ成り立つ事実」でしかない。

## 2. 誰の、どんな痛みか

- **QA / レビュアー**: プロジェクトを開いた瞬間に「いま何件通っていて、何件落ちていて、何件手つかずか」
  を知りたいが、現状は各テストケースを 1 件ずつ開いて履歴タブを確認するしかない（1-1）。しかも
  一覧のドット（完了/実行中/未実行）は「fail」を表現できないため、落ちているテストを一覧上で
  見分ける手段が最初から無い（1-2）。
- **test-vault を日常的にチェック作業に使う人**: シナリオを確認してチェックを入れていくと、サイドバーの
  「完了/実行中」が進んでいく手応えはあるが、ページを再読み込みした瞬間にすべて「未実行」に戻る
  （1-4）。積み上げた作業の記録が残らないため、「昨日どこまでチェックしたか」を毎回覚えていないと
  いけない。
- **PdM / スタンドアップの場に持ち込みたい人**: 「Aurora プロジェクトはいま何割が確認済みか」
  「最後にいつ触ったか」という軽い健全性スナップショットを、Gherkin を読んだりテストケースを
  1 件ずつ開いたりせずに得たい。現状そのための画面が存在しない。
- **長期的な保守担当**: 「どのテストがずっと落ちたまま放置されているか」を優先度付けの材料にしたいが、
  そもそも fail という実行結果を記録する経路が UI に無いため（1-3）、この問い自体に答えるための
  データが今のところ蓄積されない。

## 3. 提案（To-Be）

本企画は 2 層構造で提案する。

1. **集約表示（本題）**: `TestCase.runs` からプロジェクト単位のサマリ（pass/fail/partial/未実行の
   件数、最終実行日時、連続で通っていないテストのランキング）を導出し、1 画面で見せる。
2. **前提条件（土台）**: 1 を「意思決定に使える形」にするには、1-3（fail を記録する経路が無い）と
   1-4（何も永続化されない）という 2 つの構造的な穴を塞ぐ必要がある。塞がないまま集約画面だけを
   作っても、fail バケットは恒常的に空で、リロードのたびに実行実績がゼロに戻る「見せかけの
   ダッシュボード」になってしまう。

### 3-1. 永続化をどうするか（1-4 への対応）

| 案 | 概要 | Pros | Cons |
| --- | --- | --- | --- |
| A: 何もしない（現状のまま集約画面だけ作る） | `runs` はセッション内 state のみを集計する | 実装最小。新規依存・新規フック無し | リロードで実行実績が消えるため、「いま何件通っているか」がタブを開き直すたびにリセットされる。ダッシュボードの核心価値（意思決定に使える）を満たせない |
| B: ブラウザ localStorage にオーバーレイ保存（推奨） | docs-vault の `usePersistedState` と同じパターンを test-vault にも新設し、`runs`/`checkedIds` をプロジェクト単位でブラウザに保存、起動時に seed データへマージする | CLAUDE.md が明示的に許可している方式（アプリ側は既にこのパターンを持つ）。新規外部依存ゼロ。read/write を try/catch で握りつぶす既存方針をそのまま踏襲できる | ブラウザ単位のローカル保存であり、チームメンバー間・端末間では共有されない（4章・11章で明記） |
| C: サーバー / DB に実行結果を送信して永続化する | バックエンドを新設し、実行結果を中央集約する | チーム全員が同じ実行結果を見られる | `product-spec/README.md`・`ui-review-and-next-steps.md` が明示する「DB 永続化はスコープ外」方針、および CLAUDE.md の「外部ライブラリ・依存を増やさない」原則の双方に反する。フロントのみの Vite アプリという現在の性質を壊す |

**推奨: 案 B。** 案 A では見出しの課題（「いま何件が pass/fail/未実行か」）に恒常的には答えられず、
案 C は他の 2 企画（`spec-freshness-guard`・`team-shared-vault`）が繰り返し退けてきた「DB 導入」に
踏み込んでしまう。案 B は CLAUDE.md が既に祝福している localStorage 活用パターンを test-vault 側に
横展開するだけであり、依存もモデルも増やさずに 1-4 を解消できる。

### 3-2. fail の記録経路をどうするか（1-3 への対応）

| 案 | 概要 | Pros | Cons |
| --- | --- | --- | --- |
| X: 何もしない | チェックボックスは pass/pending の2値のまま | 実装ゼロ、既存 UI に一切触れない | fail バケットと「連続で落ちているテスト」ランキングが、手書きシードデータ以外では恒常的に空になる。企画の核心機能の半分が事実上機能しない |
| Y: ステップ単位（Given/When/Then）で pass/fail/skip を選べる全部入りエディタを作る | 実行結果の入力を本格的なテスト管理ツール相当にする | 表現力は高い | 実装規模が大きく、「引き算」の方針に反する。既存の「チェックすれば pass」という単純な操作体験を作り替えることになり、リグレッションリスクが跳ね上がる。テーマ（集約・可視化）を超えて「実行結果の入力方法」という別の企画になる |
| Z: シナリオ単位で「失敗として記録」ボタンを既存チェックボックスの隣に 1 つ追加する（推奨） | 既存の pass 専用チェック体験には一切手を入れず、新しい小さな操作を追加するだけ | 実装最小。既存の `CheckBox`・`checkedIds`・完了/実行中/未実行バッジのロジックには触れない（後述 5〜6章）。fail バケットに初めて実データが流れる | 既存の「チェック = pass の確認」という操作体験に、新しい概念（失敗の記録）を 1 つ追加することになる。UX として妥当か、レビューで確認したい（11章） |

**推奨: 案 Z。** ただし案 Z は「ダッシュボードを作る」という当初のテーマを超えて、既存の
`GherkinEditor` の操作面に新しい要素を足す判断を含む。CLAUDE.md の「やってはいけないこと」
「未実装・将来検討事項」のいずれにも該当しないため独断で進めることは可能だが、既存の使い慣れた
チェック体験に触れる変更である以上、Phase を分けて独立にリリース判断できる形にし（7章）、
かつ 11章で明示的にレビューを仰ぐ。

## 4. スコープ

### やること

- `packages/domain` にプロジェクト横断の集計を行う純粋関数（`summarizeProjectTests` /
  `rankFailingStreaks`）を追加する（5章）。
- `apps/test-vault` に localStorage オーバーレイの永続化フックを新設し、`runs`/`checkedIds`
  をブラウザ単位でセッションを跨いで保持する（5章）。
- `apps/test-vault` の `TestCaseList` に、詳細ペインへの導線として「ダッシュボード」ボタンを 1 つ
  追加する（6章）。新規ルーティングは追加しない（後述「シンプルにした点」参照）。
- プロジェクト単位の集約画面（pass/fail/partial/未実行の内訳、最終実行日時、連続で通っていない
  テストのランキング）を新設する（6章）。
- シナリオ単位で「失敗として記録」する最小限の操作を `GherkinEditor` に追加する（3-2 案 Z）。

### やらないこと（意図的に外すもの・理由つき）

| 除外項目 | 理由 |
| --- | --- |
| CI での自動テスト実行・自動記録 | test-vault は Gherkin のパースと手動チェック記録に徹したツールであり（`gherkinParser.ts` に実行系コードは無い）、実テストランナーとの接続を持たない。CI 統合は「Gherkin チェックリストアプリ」から「テスト実行基盤」へとプロダクトの性質を変える大改修であり、依存ゼロ・フロントのみという前提を覆す。本企画のスコープには含めない（実施する場合は別企画として、CI 環境・認証・実行結果の受け口設計から再検討する必要がある） |
| 仕様⇔テストのリンク実在検証・Gherkin ドリフト検知 | **本企画の対象外。`spec-test-traceability` 企画で扱う。** あちらは「テストが存在するか・仕様と食い違っていないか」というカバレッジ/整合性の問題であり、本企画が扱う「テストが通っているか」という実行結果の問題とは axis が異なる。`specId`/`specificationId` には一切触れない |
| 仕様の鮮度・コードとの乖離の可視化 | **本企画の対象外。`spec-freshness-guard` 企画で扱う。** あちらは `Specification.source`/`codeRefs` を対象にしており、本企画が対象にする `TestCase.runs` とはデータ的にも交わらない |
| 実行結果のチーム共有（複数ブラウザ間でのマージ・同期） | 3-1 案 B の localStorage はブラウザ単位。`team-shared-vault` 企画は仕様/テストの**ソースデータ**を Git 経由でチーム共有する話であり、本企画が扱う**実行時に高頻度で変わる runtime データ**をコミット対象にする設計ではない。将来チームで共有したい場合は別企画として検討する（11章） |
| ノードのドラッグ移動・ループエッジ・AI 自動フロー生成・Mermaid インポート・フローと Gherkin の自動連携 | CLAUDE.md の意図的未実装方針。本企画はフロー機能（`FlowView`/`FlowCanvas`）に一切触れない |
| ステップ（Given/When/Then）単位の pass/fail/skip 全部入り編集 UI | 3-2 案 Y として比較検討し不採用。シナリオ単位の「失敗として記録」ボタン（案 Z）に留める |
| fail 記録の取り消し（記録した run の削除・訂正） UI | 引き算優先。誤って記録した場合は新しく「チェック（pass）」または再度「失敗として記録」すれば最新の run が更新されるため、削除機能が無くても運用は成立する。ニーズが顕在化すれば別途検討（11章） |
| Slack 通知・CI バッジ等の外部連携・アラーティング | 新規の外部連携であり、ビューア内表示という本企画のスコープを超える |
| ダッシュボードの URL 共有・ディープリンク | 6章で述べる通り、既存の詳細ペイン内トグル表示として実装し、新規ルーティングを追加しない設計にする。共有 URL が必要になった場合は `team-shared-vault` 企画の共有導線と合流させるかを別途判断する |

## 5. 想定データモデル / 型の変更

### 5-1. 集計ロジック（新規・`packages/domain`）

`TestCase`（`packages/domain/src/testcase.ts`）自体は変更しない。集計値は `runs` から導出できる
派生データであり、`freshness.ts`（`spec-freshness-guard` 企画）が `Specification` を直接変更せず
派生関数として `computeFreshness` を追加したのと同じ設計方針を踏襲する。

```typescript
// packages/domain/src/testSummary.ts（新設）

import type { DocumentId } from "./document";
import type { RunStatus, TestCase } from "./testcase";

/** 最新 run の overallStatus。一度も実行されていなければ "never"。 */
export type LatestRunStatus = RunStatus | "never";

export type ProjectTestSummary = {
  total: number;
  /** pass / fail / partial / never の 4 バケット件数 */
  byLatestStatus: Record<LatestRunStatus, number>;
  /** プロジェクト内で最も新しい runAt。1件も実行されていなければ null */
  lastRunAt: string | null;
};

export type FailingStreak = {
  documentId: DocumentId;
  title: string;
  latestStatus: Exclude<RunStatus, "pass">; // "fail" | "partial"
  /** 直近の run から遡って overallStatus が pass ではない run が連続している数 */
  consecutiveNonPassingRuns: number;
  lastRunAt: string;
};

type SummaryInput = Pick<TestCase, "documentId" | "title" | "runs">;

/**
 * runs[0] が最新という前提に依存する（App.tsx の saveRun が
 * `[run, ...c.runs]` で先頭に追加するのと同じ前提）。
 */
export function latestRunStatus(runs: TestCase["runs"]): LatestRunStatus {
  return runs[0]?.overallStatus ?? "never";
}

export function summarizeProjectTests(testcases: SummaryInput[]): ProjectTestSummary {
  const byLatestStatus: Record<LatestRunStatus, number> = {
    pass: 0,
    fail: 0,
    partial: 0,
    never: 0,
  };
  let lastRunAt: string | null = null;
  for (const tc of testcases) {
    byLatestStatus[latestRunStatus(tc.runs)] += 1;
    const runAt = tc.runs[0]?.runAt;
    if (runAt && (!lastRunAt || runAt > lastRunAt)) lastRunAt = runAt;
  }
  return { total: testcases.length, byLatestStatus, lastRunAt };
}

export function rankFailingStreaks(testcases: SummaryInput[]): FailingStreak[] {
  const streaks: FailingStreak[] = [];
  for (const tc of testcases) {
    if (tc.runs.length === 0 || tc.runs[0].overallStatus === "pass") continue;
    let count = 0;
    for (const run of tc.runs) {
      if (run.overallStatus === "pass") break;
      count += 1;
    }
    streaks.push({
      documentId: tc.documentId,
      title: tc.title,
      latestStatus: tc.runs[0].overallStatus as Exclude<RunStatus, "pass">,
      consecutiveNonPassingRuns: count,
      lastRunAt: tc.runs[0].runAt,
    });
  }
  return streaks.sort((a, b) => b.consecutiveNonPassingRuns - a.consecutiveNonPassingRuns);
}
```

`packages/domain/src/index.ts` に既存の `documentId.ts` のエクスポート方式と同様に、型と関数を追記する。

### 5-2. ローカル永続化オーバーレイ（新規・`apps/test-vault`）

`Specification`/`TestCase` の手書きスキーマ（`schema.ts`）は変更しない。仕様書ファイルに新しい
入力義務を課さない、という `team-shared-vault` 企画と同じ判断を踏襲する。

```typescript
// apps/test-vault/src/hooks/usePersistedState.ts（新設・docs-vault と同一実装）
import { useEffect, useState } from "react";

export function usePersistedState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initialValue : (JSON.parse(raw) as T);
    } catch {
      return initialValue;
    }
  });
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ストレージ書き込み不可でも無視する
    }
  }, [key, value]);
  return [value, setValue] as const;
}
```

```typescript
// apps/test-vault/src/hooks/useRunOverlay.ts（新設・概念）
import type { DocumentId } from "@specvault/domain";
import type { TestRun } from "../types";
import { usePersistedState } from "./usePersistedState";

const MAX_RUNS_PER_CASE = 20; // localStorage 肥大化の上限（9章リスク対策）

type RunOverlayEntry = { runs: TestRun[]; checkedIds: string[] };
type RunOverlay = Record<DocumentId, RunOverlayEntry>;

// キーは "test-vault:runOverlay:<projectId>"。docs-vault の
// "docs-vault:<name>" 名前空間と同じ命名規則をプロジェクト単位に拡張する。
export function useRunOverlay(projectId: string) {
  return usePersistedState<RunOverlay>(`test-vault:runOverlay:${projectId}`, {});
}
```

`App.tsx` の `initialTestcases` に対し、起動時は「オーバーレイに該当 `documentId` のエントリが
あればそちらを使い、無ければ seed（`TestCaseFile` に手書きされた `runs`/`checkedIds`）をそのまま
使う」形でマージする。`runs`/`checkedIds` が変化するたび（`doSave`・`saveRun`・チェック操作の後）
に、変化した `documentId` 分だけオーバーレイへ書き戻す。**seed に存在しない `documentId` を
オーバーレイが上書きすることはなく、オーバーレイが空の場合は常に seed へフォールバックする**
（9章・10章で明示的にテストする）。

### 5-3. シナリオ単位の失敗記録（新規・`apps/test-vault`、既存フローへの追記）

新しい型は不要。既存の `saveRun`（App.tsx 247-263行目）をそのまま呼び出す、新しいハンドラを
1 つ追加するだけで実現できる。

```typescript
// App.tsx 内、既存 checkScenario の隣に追加するイメージ
const markScenarioFailed = (scId: string) => {
  const sc = scenariosRef.current.find((s) => s.id === scId);
  if (!sc || sc.steps.length === 0) return;
  const failedSteps = sc.steps.map((st) => ({ ...st, status: "fail" as const }));
  saveRun("scenario", [toScenarioResult({ ...sc, steps: failedSteps })]);
  // ライブのチェック表示（scenarios state）・checkedIds には触れない。
  // 失敗の記録は runs（履歴）にのみ残し、チェックボックスは pass/pending の
  // 2値のまま維持する（CheckBox コンポーネントの改修不要）。
};
```

`checkedIds` を更新する既存の同期 effect（App.tsx 294-306行目）は `scenarioStatus(s.steps) === "pass"`
の id だけを拾うため、`markScenarioFailed` が呼ばれても `checkedIds` は変化しない。これにより
`TestCaseList.tsx` の `caseStatus()`（完了/実行中/未実行バッジ）のロジックには一切手を入れずに済む。

## 6. 画面・UXへの影響

すべて test-vault の既存パターン（インラインスタイル + `var(--*)` CSS 変数、`constants.ts` の
`runStatusColor`/`scenarioStatusColor` ラッパー経由）を踏襲する。test-vault は Tailwind の
`app-*` クラスを設定はしているが実装では使っていないため（`packages/design-system/src/preset.ts`
経由で利用可能だが、既存コンポーネントは一貫して CSS 変数 + インラインスタイル）、新規コンポーネントも
既存の記法に合わせる。新しい色は追加しない — 必要な pass/fail/partial/未実行（none）の 4 色は
`packages/design-system/src/semantic.ts` の `runStatusColor`（26-31行目）にすでに全て揃っている。

### test-vault

- **`TestCaseList.tsx`**: プロジェクトセレクタの下、既存の「+ 新規テストケース」ボタンと同じ並びに
  「ダッシュボード」ボタンを 1 つ追加する。
- **新規 `Dashboard.tsx`（`features/dashboard/`）**: 既存の `detailPane` の表示枠（`glass` +
  `panelStyle`、`App.tsx` 494-509行目）を再利用し、選択中プロジェクトの集計結果を表示する。
  - ヘッダー: プロジェクト名 + 最終実行日時（`summarizeProjectTests().lastRunAt`。無ければ
    「まだ実行されていません」）。
  - 内訳バー: pass/fail/partial/未実行の 4 区間を横幅比率で並べた帯（`runStatusColor` そのまま、
    チャートライブラリ不使用、`div` の `flex` + `background` で自前描画）。
  - 4 つの件数タイル（pass/fail/partial/未実行）。
  - 「連続して通っていないテスト」ランキング（`rankFailingStreaks()` の上位 N 件）。各行クリックで
    既存の `selectCase` + `setTab("history")` を呼び、そのテストケースの履歴タブへ直接遷移する
    （新しい遷移ロジックを作らず、既存の id 起点ルーティングをそのまま使う）。
- **`GherkinEditor.tsx`**: シナリオ見出し行の既存 `CheckBox`（243-270行目）の隣に、小さな
  「失敗として記録」ボタンを追加する（`✕` アイコン、`runStatusColor("fail")` で着色）。押下すると
  `markScenarioFailed` を呼ぶだけで、既存の `CheckBox` の見た目・状態遷移には変更を加えない。

### 導線をシンプルにした点（あえてやらなかったこと）

ダッシュボードを URL ルート（例 `/<projectId>/dashboard`）として実装する案も検討したが、見送った。
test-vault の既存ルーティング（`App.tsx` 120-138行目）は `location.pathname` を
`[projectId, shortId, tab?]` として素朴にパースしており、`dashboard` という文字列がテストケースの
`shortId` と衝突するリスクがある。ダッシュボードは「詳細ペインに何を表示するか」を切り替える
ローカルな UI state（`dashboardOpen: boolean`、`selectCase`/`onProject` 呼び出し時に自動で false に
戻す）として実装し、新しいルート・新しい衝突可能性を持ち込まない。ディープリンク非対応にする代わりに
実装とテストの範囲を最小に保つトレードオフである（4章・11章）。

### docs-vault

変更なし。`SpecList`/`SpecDetail`/`FlowView`/`MarkdownView` のいずれにも触れない。

### 影響しない画面

- `FlowView`/`FlowCanvas`/`NodePanel`（フロー図関連、docs-vault） — 対象外。
- `ScreenInfo.tsx`（url/queryParams 表示） — 変更なし。
- `TestCaseDetail.tsx` の Gherkin タブ本体・履歴タブの既存描画ロジック — `GherkinEditor` への
  ボタン追加以外は変更なし。

## 7. 段階的リリース計画

### Phase 1（S）— 集計ロジックとダッシュボード画面（永続化なし）

- `packages/domain/src/testSummary.ts` を追加。
- `TestCaseList` に「ダッシュボード」ボタン、`Dashboard.tsx` を追加。表示対象は現在ロードされている
  `testcases`（ビルド時 seed + 現在のセッション中に行ったチェック操作）のみ。
- 単体で出る価値: プロジェクトを 1 つずつ開かなくても、いま開いているセッション中に確認した内容を
  横断で見られるようになる。ただし 1-4 が未解消のため、fail・未実行の内訳はリロードで消える。
  Phase 1 単体では「見せかけのダッシュボード」に留まることをリリースノートで明記する。

### Phase 2（S）— ローカル永続化でセッションを跨がせる

- `usePersistedState`（test-vault 版）・`useRunOverlay` を追加し、`App.tsx` の `testcases` 初期化を
  オーバーレイ経由に差し替える。
- 単体で出る価値: リロード・タブを閉じて開き直しても pass/未実行/最終実行日時が保持される。
  「昨日どこまでチェックしたか」を覚えていなくてよくなる（2章）。
- fail バケットは、この時点でもまだ手書きシードデータ以外ではほぼ空のまま（1-3 が未解消のため）。

### Phase 3（M）— 失敗の記録経路を追加し、ランキングを実データ化する

- `GherkinEditor` に「失敗として記録」ボタンを追加し、`markScenarioFailed` を配線する。
- `rankFailingStreaks()` の結果がダッシュボードで実際に意味を持つようになる。
- 既存のチェック体験（`CheckBox`・`checkedIds`・完了/実行中/未実行バッジ）には一切変更を加えない
  設計とし、リグレッションの影響範囲を新規追加ボタン 1 個に閉じ込める。
- Phase 1・2 のリリース後、実際にどれだけダッシュボードが見られているかを確認してから着手する
  判断もあり得る（8章）。

各 Phase は単体でリリース判断可能。ただし Phase 1 のみでの単独リリースは「見せかけ」になりやすいため、
少なくとも Phase 1+2 をセットで出すことを推奨する。

## 8. 成功指標

test-vault にはアクセス解析・テレメトリの基盤が無く、本企画でも追加しない（サーバー常駐が前提の
計測はスコープ外）。指標は定性・手動観測ベースとする。

- ダッシュボード導線（「ダッシュボード」ボタン）が実際に使われているか（利用者ヒアリングで確認）。
- Phase 2 導入後、ブラウザをリロードしても pass/未実行の内訳・最終実行日時が保持されることを
  手動確認できる。
- Phase 3 導入後、`rankFailingStreaks()` が 0 件以外の結果を返すプロジェクトが実際に出てくるか
  （0 件のままなら「失敗として記録」ボタンが使われていない、または本当に落ちているテストが無い、
  のどちらかを意味する — 定点観測する）。
- QA / PdM が「テストケースを 1 件ずつ開かずに、プロジェクトの実行状況を把握できるようになったか」
  を利用者ヒアリングで確認する。

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| localStorage に `runs` 履歴を無制限に貯めると肥大化する | `useRunOverlay` の書き込み時に、1 テストケースあたりの保持件数を上限（既定 20 件）で切り詰める（5-2） |
| 複数ブラウザ・複数人で作業すると実行結果がブラウザごとに分裂し、チームとしての単一の真実にならない | 3-1 で明示した通り本企画は「個人ブラウザのローカル状態」と位置づける。ダッシュボードのヘッダーに小さく「このブラウザでの記録」等の注記を出し、誤解を防ぐ。チーム共有は別企画（11章） |
| 「失敗として記録」ボタンの誤操作でノイズが増える | 削除・取り消し UI は持たせないが（4章）、ボタンにホバーツールチップで説明を出し誤操作を減らす。誤って記録しても、次に正しくチェック（pass）すれば `latestRunStatus` は pass に戻り、ダッシュボードの表示は最新状態に追従する |
| オーバーレイのマージロジックに不具合があると、手書きシードの `runs` が消える・上書きされる | オーバーレイに該当 `documentId` が無ければ必ず seed をそのまま使うフォールバックを徹底し、10章のテスト観点で明示的に確認する |
| `rankFailingStreaks` の「連続」判定が `runs` 配列は先頭が最新という前提に依存しており、将来この前提が崩れると誤集計になる | `testSummary.ts` のコメントに前提を明記し（5-1）、`App.tsx` の `saveRun` が `[run, ...c.runs]` で
   先頭追加している実装（247-263行目）と対になっていることをテスト観点に含める |
| ダッシュボード導線の追加で `TestCaseList` の縦の高さが増え、モバイルで既存の「+ 新規テストケース」ボタンの位置がずれる | レスポンシブ確認をテスト観点に含める（10章） |
| Phase 3 の「失敗として記録」が、既存のチェック体験に新しい操作概念を持ち込むことに対する UX 上の違和感 | 3-2 で比較検討済み。Phase を分離しているため、Phase 1+2 のみをリリースしレビューを待つ判断も可能 |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 全件 pass のプロジェクト | 全テストケースの最新 run が pass | `byLatestStatus.pass === total`、fail/partial/never は 0 |
| 一度も実行されていないテストケース | `runs.length === 0` | `latestRunStatus` が `"never"` を返す |
| 最新 run が partial | `scenarioResults` の一部だけ fail | `byLatestStatus.partial` にカウントされ、`fail`/`pass` にはカウントされない |
| 連続 fail からの pass 復帰 | `runs` が `[pass, fail, fail]`（先頭が最新） | `rankFailingStreaks` に含まれない（`runs[0].overallStatus === "pass"` のため除外） |
| 連続 fail が続く場合 | `runs` が `[fail, fail, fail, pass, ...]` | `consecutiveNonPassingRuns === 3`（先頭から `pass` に当たるまでを数える） |
| `runs` が空配列 | テストケース作成直後 | `rankFailingStreaks` の対象から除外される（`runs.length === 0` で早期 `continue`） |
| プロジェクトにテストケースが 0 件 | 新規プロジェクトなど | ダッシュボードが「このプロジェクトにはテストケースがありません」を表示し、0 除算やクラッシュが起きない |
| オーバーレイに未知の `documentId` が残っている（テストケース削除後の残骸） | `useRunOverlay` の該当エントリを seed 側に対応する `documentId` が存在しない状態でロード | 例外を投げず、単に無視される |
| 「失敗として記録」の連打 | 同一シナリオに対して短時間に複数回押す | `runs` に複数件の fail エントリが追記され、`consecutiveNonPassingRuns` が正しく増える（重複排除はしない仕様） |

### 既存機能への影響（リグレッション）

| 対象機能 | 確認内容 | リグレッションリスクの理由 |
| --- | --- | --- |
| `TestCaseList` の完了/実行中/未実行バッジ（`caseStatus()`） | Phase 3 導入後も、バッジの判定ロジック（`checkedIds` 基準）が変化しない | `markScenarioFailed` は `checkedIds` を更新しないため理論上影響しないはずだが、実際の表示で確認する |
| 既存のチェック操作（`checkScenario`/`checkAll`） | pass ⇔ pending のトグルが従来通り動く | `GherkinEditor` にボタンを追加する変更が、既存 `CheckBox` のクリックハンドラ・disabled 状態（`dirty` 時）に干渉しないか確認要 |
| Gherkin 編集・保存（`doSave`） | 保存時に `checkedIds` がリセットされる既存挙動（App.tsx 231-245行目）が変わらない | 本企画は `doSave` のロジックそのものは変更しないが、オーバーレイへの書き戻しタイミングが `doSave` 後の `runs`/`checkedIds` 変化と正しく同期しているか確認要 |
| 履歴タブ（`TestRunHistory.tsx`） | 既存の run 一覧表示・展開/折りたたみが従来通り動く | 本企画は `runs` の中身（seed + fail 記録分）を増やすが、表示コンポーネント自体は変更しないため影響ゼロのはずだが件数増加時の表示崩れが無いか確認する |
| プロジェクト切り替え（`onProject`） | プロジェクトを切り替えた際、ダッシュボードが正しく非表示に戻り、次に選んだプロジェクトの集計に切り替わる | `dashboardOpen` を `onProject` 呼び出し時にリセットし忘れると、別プロジェクトの詳細ペインにダッシュボードが残る可能性がある |
| 新規テストケース作成（`newCase`） | 「+ 新規テストケース」ボタンの位置・動作がダッシュボードボタン追加後も変わらない | `TestCaseList` の同じ並びに新規ボタンを追加するための flex レイアウト変更が既存ボタンを押し出さないか確認要 |
| URL 直リンク（`pathFor`/`shortId`） | 既存のテストケース直リンクが Phase 1〜3 のいずれの変更後も従来通り解決する | ダッシュボードを URL ルートにしない設計にしたため理論上影響しないが、念のため既存の `notFound` 判定・`shortId` 計算に変化がないことを確認する |
| `assertUniqueDocumentIds` によるロード時検証 | `testSummary.ts` 追加後も `loader.ts` の重複・欠落検出が従来通り機能する | `testSummary.ts` は `TestCase` の形状に手を入れないため影響しないはずだが、`packages/domain/src/index.ts` への追記によるインポート循環が無いか確認する |

### レスポンシブ

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 768px 未満（モバイル） | ダッシュボードの内訳バー・件数タイル・ランキングがモバイル幅で崩れない | 件数タイルは 2〜4 列グリッドから 1 列スタックへ切り替わる（既存の `isMobile` 分岐パターンを踏襲） |
| 768px 未満（モバイル） | `TestCaseList` の「ダッシュボード」ボタンと「+ 新規テストケース」ボタンが重ならない | 縦積みレイアウトで両ボタンが視認できる |
| 768px 境界の切り替え | リサイズで PC⇔モバイルが切り替わる瞬間 | ダッシュボード表示中でもレイアウトが破綻せず切り替わる（`useIsMobile()` の既存挙動と同期） |
| モバイルの「失敗として記録」ボタン | Gherkin プレビューの各シナリオ行でチェックボックスと並んでも折り返さない | 既存の `control` 要素（`flex: "0 0 auto"`）と同じ扱いで幅超過時にはみ出さない |

### データ整合性

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| オーバーレイ ⇔ seed のマージ | オーバーレイが空の状態で初回ロードする | seed の `runs`/`checkedIds` がそのまま使われ、データが失われない |
| オーバーレイの上限適用 | 21 件目の run を記録する | 最も古い run が切り詰められ、`runs.length` が上限（20）を超えない |
| `runs[0]` が最新という前提 | `saveRun` が `[run, ...c.runs]` で先頭追加する実装のまま変化していない | `latestRunStatus`/`rankFailingStreaks` の前提が壊れていない |
| `TestRunFile`（seed・schema.ts）が `stepResults` のみを持つ場合 | `scenarioResults` を持たない手書き seed データ | `latestRunStatus` は `overallStatus` のみを見るため、`scenarioResults`/`stepResults` のどちらの形式でも正しく集計できる |
| フロー図データへの非干渉 | ノード座標重複なし・DAG 成立の既存検証ロジックに変更がない | 本企画は `usecases`/`nodes`/`edges` に一切触れないため、既存のフロー関連データ・検証ロジックは無傷であることを確認する |
| `documentId` 一意性との整合 | `testSummary.ts` の集計関数が `documentId` の重複・欠落を新たに生み出さない | 集計は読み取り専用の派生値であり、`assign-document-ids.mjs` の採番ロジックには触れていないことを確認する |

### デザインシステム整合・環境制約

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| トークン直書きの有無 | ダッシュボードの内訳バー・タイル・バッジの色指定 | すべて `constants.ts` の `runStatusColor`/`scenarioStatusColor`（`@specvault/design-system/semantic` 由来）または `var(--*)` 経由。生のカラーコード（`#`）を新規に直書きしていない |
| 新規色の要否 | pass/fail/partial/未実行の 4 色 | `semantic.ts` の `runStatusColor` に既存で揃っており、新規の色定義を追加していない |
| 外部チャートライブラリの不使用 | 内訳バーの描画 | `div` の `flex`/`background` による自前 CSS 実装のみで、チャートライブラリを追加していない |
| localStorage の利用範囲 | オーバーレイの読み書き | CLAUDE.md が許可する `apps/*` 構成での localStorage 利用方針（`usePersistedState` パターン、try/catch で握りつぶす）に準拠している |
| キー名前空間の一貫性 | `test-vault:runOverlay:<projectId>` というキー命名 | docs-vault の `docs-vault:<name>` 名前空間と対になる命名規則になっている |
| 外部ライブラリ非依存 | 集計関数・オーバーレイフックの実装 | 新規の npm パッケージを `package.json` に追加していない |

## 11. 未決事項（レビューで判断したいこと）

1. **Phase 3（「失敗として記録」ボタン）を本企画に含めてよいか。** 既存の「チェック = pass の確認」
   という単純な操作体験に、新しい概念（失敗の記録）を追加することになる。CLAUDE.md・design-decisions.md
   のいずれの禁止事項にも該当しないが、既存のよく使われている操作面に触れる変更である以上、
   UX として妥当かをレビューで判断してほしい。不採用の場合、fail バケットと「連続で落ちているテスト」
   ランキングは手書きシードデータに依存したままになる前提で Phase 1+2 のみをリリースする。
2. **localStorage オーバーレイの保持上限（既定 20 件/テストケース）は妥当か。** 手動チェック中心の
   運用でどの程度の頻度で記録が増えるか、実際の利用実績を見てから調整したい。
3. **ダッシュボードを URL ルートにせず、詳細ペインのローカル state トグルとして実装する判断でよいか。**
   将来「このダッシュボードの URL を Slack に貼って見せたい」というニーズが出た場合、
   `team-shared-vault` 企画の共有導線（そちらは仕様データの Git 共有が主眼）とどう合流させるかは
   別途検討が必要になる。
4. **「連続で落ちている」の単位を run 回数ではなく経過日数にすべきか。** 現状の設計は
   `runs` 配列の連続件数で数えるが、手動チェック中心の運用では「何回連続で失敗したか」よりも
   「何日間 pass していないか」（`runAt` の日付差）の方が実感に近い可能性がある。どちらの軸を
   一次指標にするかはレビューで判断したい。
5. **Phase 3 着手のタイミング。** Phase 1+2 リリース後、実際にダッシュボードがどれだけ見られているか
   を確認してから Phase 3 に着手する運用でよいか、それとも 3 Phase を一括でリリースするか。
