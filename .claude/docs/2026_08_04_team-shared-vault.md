# 企画: specs 共有オプトイン + 静的ホスティング配信（Git as a Backend）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-04 |
| テーマ | 一人用ツールからチームの共有知へ |
| 想定規模 | M |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

SpecVault は「一人が自分のローカルで仕様を書いて自分で見る」ことを前提に組み上がっている。根拠は次の4点。

**(1) 仕様データがビルド時に静的バンドルされ、実行時に外部から取得する手段がない**

`apps/docs-vault/src/loader.ts` は `import.meta.glob("../specs/*/project.ts", { eager: true })` と `import.meta.glob("../specs/*/*.ts", { eager: true })`（6〜13行目）で `specs/` 配下を **ビルド時に** 全件読み込む。API 呼び出しもファイルフェッチもない。つまり「仕様を見せる」ためには、見せたい相手が同じ `specs/` の中身を持った状態でビルドし直す必要がある。

**(2) specs/ の大半が `.gitignore` で除外され、サンプル以外はリポジトリに存在しない**

`.gitignore`:

```
# 個人の仕様書はローカル保持・非公開。サンプルの aurora のみデモ用に追跡する
apps/docs-vault/specs/*
!apps/docs-vault/specs/aurora
apps/test-vault/testcases/
```

README.md にも明記されている。

> `specs/aurora/` 以外の `specs/` 配下は `.gitignore` で除外している。各自の仕様書はローカルで管理され、リポジトリには公開されない。

`scripts/assign-document-ids.mjs` の冒頭コメントも「specs/ と testcases/ の大半は .gitignore 済みで git の巻き戻しが効かない」と明言しており、開発陣自身が「ローカル限定」を前提コードとして書いている。

**(3) UI 状態の永続化が `localStorage` 一本で、端末をまたげない**

`apps/docs-vault/src/hooks/usePersistedState.ts` と `packages/onboarding/src/storage.ts`（`readSeen` / `writeSeen`）はどちらも `window.localStorage` を直接読み書きする。選択中プロダクト、フローの向き、オンボーディング既読フラグなど、すべてがブラウザ単位。同じ人が PC を変えるだけで消える。チームで共有する仕組みは元から想定されていない。

**(4) ドメインモデルに「共有」を扱うための情報が存在しない**

`packages/domain/src/document.ts` の `DocumentBase`、`project.ts` の `Project`、`specification.ts` の `Specification` のいずれにも、作成者・更新者・可視性・共有範囲に相当するフィールドがない。一方で `documentId`（`<PROJECT_KEY>-<連番>`）はプロジェクト単位でグローバルに一意性を強制する仕組み（`assertUniqueDocumentIds`）が既にあり、これは複数人が並行して仕様を追加しても ID が衝突しないという、共有に転用できる数少ない既存資産である。

加えて、`.github/workflows/` が存在せず、CI/CD パイプラインは一切ない。配布手段は `pnpm dev` のローカル起動のみ。

## 2. 誰の、どんな痛みか

- 仕様を書いた本人（PdM・エンジニア）が、デザイナーや QA、他のエンジニアに見せたいとき、「リポジトリを clone して `pnpm install && pnpm dev` してください」としか言えない。URL 一本で見せられない。
- 仕様のレビューコメントは Slack や口頭に流れ、SpecVault 自体には残らない。仕様書を見ながら議論した内容が、後から仕様書を開いた人には伝わらない。
- 複数人が同じプロダクトの別画面を書いていても、お互いのローカルにしかないため、記述の重複や矛盾（同じ画面を2人が別々に仕様化する、片方だけ更新されて食い違う）に誰も気づけない。
- 新しいメンバーが「このプロダクトの仕様書、誰かが書いていたはずだが今どこにあるか分からない」という状態になる。仕様の所在自体が属人化する。

## 3. 提案（To-Be）

必要なのは「全員がリアルタイムで共同編集できる DB」ではなく、「書いた仕様を URL 一本でチームに見せられる状態」である。現在の性質（フロントのみの Vite アプリ、`import.meta.glob` による静的読み込み、依存ゼロ）を壊さずに達成する。

### 配布・共有方式の比較

| 案 | 概要 | Pros | Cons |
| --- | --- | --- | --- |
| **A: Git as a Backend + 静的ホスティング（推奨）** | `.gitignore` の除外をプロダクト単位でオプトイン解除し、specs をリポジトリにコミット。CI でビルドし、静的ホスティング（GitHub Pages / Cloudflare Pages 等）に自動デプロイして共有 URL を発行する | 既存の `import.meta.glob` 方式・`loader.ts` を一切変更しなくてよい。バックエンド・DB 追加ゼロ。作成者・更新履歴・レビューは Git（`git blame` / `git log` / PR）がそのまま提供する。追加実装が最小 | リアルタイム共同編集やインライン評価コメントはできない。更新の反映に「コミット → CI → デプロイ」のラグ（数分）がある |
| B: バックエンド API + DB 導入 | 仕様データを DB 化し、API サーバーで動的配信・編集する | リアルタイム編集、権限管理、コメントなどをフルに実現できる | インフラ運用（サーバー・DB・認証）がまるごと新規発生し、「フロントのみの Vite アプリ」という現在の性質を捨てることになる。CLAUDE.md の「依存ライブラリ追加は最小限」の原則にも反し、投資対効果が見合わない |
| C: 外部 SaaS（Notion / Google Docs 等）への移行 | 仕様データを外部ドキュメントツールで管理し、SpecVault は埋め込みビューアに徹する | 同時編集・コメントなど既存のコラボ機能をそのまま使える | SpecVault の構造化データ（`node`/`edge` によるフロー図、Gherkin ハイライト）を失う。結局「ただの埋め込み表示」になり、`packages/domain` のドメインモデルが宙に浮く |

**推奨: 案A（Git as a Backend + 静的ホスティング）**

理由:

1. `apps/docs-vault/specs/aurora/` は既に「`.gitignore` の例外としてコミットされ、全員が見られる」状態にある。案Aはこの仕組みを他のプロダクトにも広げるだけであり、新しい概念を持ち込まない。
2. `loader.ts` の `import.meta.glob` はビルド時に `specs/` を丸ごと読むため、「specs がリポジトリにある」状態さえ作れば、コード変更なしで共有が成立する。
3. Git がそのまま「誰が書いたか」（コミット author）、「いつ変わったか」（`git log`）、「レビュー」（PR）を提供する。ドメインモデルに新規フィールドを持たせずに済む。
4. `apps/docs-vault/docs/product-spec/ui-review-and-next-steps.md` が明示的に「やらないほうがいいこと」として DB 永続化・ログイン・複雑な権限管理を挙げており、案Aはこれらのいずれにも触れない。

## 4. スコープ

### やること

- `apps/docs-vault/specs/` の共有をプロダクト単位のオプトイン方式にする（`.gitignore` の例外行をプロダクトごとに追加）
- CI（GitHub Actions）で `pnpm build`（型チェック＋ `assertUniqueDocumentIds` の検証を含む）を実行し、静的ホスティングへ自動デプロイする
- 共有 URL 経由で閲覧できるようにする（ビューアとしての機能は現状のまま）
- 仕様書に「最終更新者・更新日時」をビルド時に `git log` から算出して表示する（Phase 3、任意）

### やらないこと（意図的に外すもの・理由つき）

- **リアルタイム共同編集**: CLAUDE.md には明示の禁止事項として載っていないが、実現にはバックエンド常駐・WebSocket 等が要り、フロントのみの Vite アプリという現在の性質を捨てることになる。まずは PR ベースの非同期レビューで十分に価値が出る
- **ログイン・ユーザー認証機能の実装**: `ui-review-and-next-steps.md` の「やらないほうがいいこと」に明記されている（ログイン、複雑な権限管理）。非公開にしたい場合は、静的ホスティング側の Basic 認証や IP 制限、あるいは private リポジトリ＋組織 SSO の閲覧権限で代替する。SpecVault 自体に認証機能を作り込まない
- **コメント・議論機能**: 新規機能追加であり「共有できる状態にする」というテーマの本質から外れる。当面は GitHub の PR コメントで代替する
- **DB 導入**: 3章で比較検討し不採用（案B）
- **AI 自動生成フロー・Mermaid インポート・フローと Gherkin の自動連携**: CLAUDE.md の「未実装・将来検討事項」に明記された意図的な未実装方針であり、本企画でも触れない
- **test-vault の `testcases/` の共有**: 同じ `.gitignore` の課題（`apps/test-vault/testcases/` は例外なしで全除外）を抱えるが、対象範囲が異なるため本企画のスコープ外とする。案Aが有効と実証できたら、同一パターンを test-vault に適用する別企画として起こす
- **プロダクト横断の全文検索インデックス化・全社ポータル化**: 「まず見せられる」ことが目的であり、検索基盤の拡張は過剰投資

## 5. 想定データモデル / 型の変更

結論として、**手書きスキーマ（`SpecFile` / `ProjectFile`）は変更しない**。共有に必要なメタ情報（作成者・更新日時）は Git 履歴から導出可能であり、`packages/domain` や `apps/docs-vault/src/schema.ts` に新規フィールドを追加すると、仕様書を書く人に新しい入力義務を課すことになり「引き算」の方針に反する。

代わりに、ビルド時導出値として `Spec`（`apps/docs-vault/src/types.ts`）に **任意**の `lastEditedBy` を Phase 3 でのみ追加する案を検討する。

```ts
// apps/docs-vault/src/types.ts への追加案（Phase 3、未確定）
export type LastEditedBy = {
  name: string; // git commit author name
  date: string; // ISO 8601
  commit: string; // short sha
};

export type Spec = {
  // ...既存フィールドはそのまま
  lastEditedBy?: LastEditedBy; // loader.ts がビルド時に git log から埋める。SpecFile には持たせない
};
```

`SpecFile`（手書きスキーマ、`apps/docs-vault/src/schema.ts`）には追加しない。`loader.ts` 側で各 spec ファイルパスに対し `git log -1 --format=... -- <path>` を実行し、`Spec` オブジェクトに合成する。これにより仕様書の書き手は今まで通りの体験を維持できる。

**可視性フラグ（`visibility: "team" | "draft"` 等）は追加しない。** 理由は、公開・非公開の境界を「ファイルがリポジトリに commit されているか」という Git 標準の仕組みに一本化した方がシンプルで、`ui-review-and-next-steps.md` が戒める「複雑な権限管理」に踏み込まずに済むため。プロダクト単位で `.gitignore` の例外行を足すかどうかが、そのまま可視性の切り替えになる。

`Project`（`packages/domain/src/project.ts`）、`documentId` の採番ロジック（`documentId.ts`）は変更不要。`assertUniqueDocumentIds` が複数人の並行追加を既に安全にしている。

## 6. 画面・UXへの影響

閲覧体験そのものは変えない。追加するのは次の2点のみ（Phase 3、任意）。

- 仕様書詳細ヘッダーに「最終更新: {name} · {date}」の1行を追加する（`SpecDetail` 相当のコンポーネント。既存の `text-app-muted` トークンで表示し、新規デザイントークンは追加しない）
- 共有 URL をコピーするボタンを追加する（`window.location.href` をコピーするだけの最小実装。バックエンド不要）

PC/モバイルのレイアウト、サイドバー、フロービューア、Markdown/Gherkin レンダリングには変更を加えない。

## 7. 段階的リリース計画

### Phase 1: オプトイン共有の土台作り（コード変更なし）

- `.gitignore` にプロダクト単位の例外行を追加できることをドキュメント化する（README.md、`apps/docs-vault/docs/product-spec/` に追記）
- 共有したいプロダクトの `specs/<product>/` を `.gitignore` の例外に加えてコミットする運用を試験導入する（`aurora` の例外パターンをそのまま踏襲）
- `pnpm build` の `verify:ids`（`assertUniqueDocumentIds` 経由）が複数人のコミットでも通ることを確認する

Phase 1 単体の価値: リポジトリを clone した人（社内メンバー）同士では、この時点で既に仕様が共有される。ローカルビルドを求める点は変わらないが、「各自バラバラの specs/」から「チームで1つの specs/」への転換はここで完了する。

### Phase 2: CI ビルド + 静的ホスティング配信

- `.github/workflows/deploy.yml` を新設し、`main` への push で `pnpm install && pnpm build`（型チェック＋ `verify:ids` を含む）を実行
- ビルド成果物（`apps/docs-vault/dist/`）を GitHub Pages または Cloudflare Pages 等の静的ホスティングへデプロイ
- 新規依存パッケージは追加しない（GitHub Actions の標準アクションのみ使用）

Phase 2 単体の価値: 「URL を送るだけで見せられる」が実現し、clone・pnpm install という参入障壁が消える。

### Phase 3: 更新履歴の可視化（任意）

- `loader.ts` にビルド時の `git log` 参照を追加し、`Spec.lastEditedBy` を合成する
- 仕様書ヘッダーに最終更新者・更新日時を表示する
- 共有 URL コピー機能を追加する

Phase 3 単体の価値: 「誰が最後に触ったか」が一目で分かるようになり、属人化した所在確認が減る。

各 Phase は独立してリリース可能で、Phase 1 のみでも Phase 2・3 に進まなくても価値が出る設計にしている。

## 8. 成功指標

- `apps/docs-vault/specs/` 配下でコミットされているプロダクト数（`aurora` のみ → 複数プロダクトへ）
- 共有 URL のユニーク訪問者数（Phase 2 以降。まずは静的ホスティング側の標準アクセスログで計測し、外部計測タグの追加は行わない）
- 「clone せずに仕様書を見た」という声がヒアリングやチームアンケートで確認できるか（定性）
- CI ビルドの成功率・所要時間（specs 増加によるビルド時間の悪化がないか）

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| 機密情報を含む仕様が誤ってコミット・公開される | プロダクト単位のオプトイン方式（全体一括解除ではない）にし、共有前に仕様の内容レビューを必須にする。ホスティング側で Basic 認証や IP 制限をかけ、デフォルトを非公開寄りにする |
| `specs/` が増えるにつれ `import.meta.glob` の eager 読み込みでビルド時間が悪化する | Phase 2 の CI でビルド時間を計測し、閾値（例: 3分）を超えたらプロダクト単位の分割ビルドを検討する。現時点では計測前なので先回りした最適化はしない |
| 静的ホスティングの公開範囲設定を誤り、意図せず社外に公開される | デプロイ設定（ホスティングの visibility）をコードレビュー対象に含める。Phase 2 導入時に一度、公開範囲を人間が確認するチェックリストを用意する |
| Phase 3 の `git log` 参照がビルド環境（浅い clone・shallow fetch）で正しく取得できない | CI の checkout アクションで `fetch-depth: 0`（または十分な深さ）を指定する。取得できない場合は `lastEditedBy` を省略し、UI 側は undefined を握りつぶして非表示にする（既存の `usePersistedState` の try/catch 方針と同じ考え方） |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| `.gitignore` オプトイン | プロダクト A のみ例外解除してコミットした状態で `pnpm build` | プロダクト A の specs のみがバンドルされ、他プロダクトはローカルのまま除外される |
| CI ビルド | `main` へ push した際に GitHub Actions が起動する | `pnpm install && pnpm build` が成功し、デプロイまで完走する |
| `verify:ids` との整合 | 複数プロダクトの spec を同時にコミットした状態で `assign-document-ids.mjs --verify` を実行 | `documentId` の重複・欠落があれば CI が落ち、マージをブロックする |
| `lastEditedBy`（Phase 3） | git 履歴のある spec ファイルに対して `loader.ts` がビルドされる | `name` / `date` / `commit` が正しく表示される |
| `lastEditedBy` の異常値 | shallow clone 環境や `git log` が失敗する環境でビルドする | クラッシュせず `lastEditedBy` が undefined のまま表示側でスキップされる |

### 既存機能への影響（リグレッション）

| 対象機能 | 影響評価 | リスク理由 |
| --- | --- | --- |
| 検索・タグフィルター | 影響なし想定。ただし spec 件数が増えるため要確認 | `specs/` の件数が `aurora` 単体から複数プロダクト分に増える。フィルターUIの表示件数・スクロール挙動が変わる可能性がある |
| カテゴリ・ステータス（approved/review/draft）表示 | 影響なし想定 | 型（`SpecStatus`）を変更しないため、既存のステータスバッジ描画ロジックはそのまま |
| フロービューア（`FlowCanvas` 相当） | 影響なし想定。ただし新規プロダクトの spec が持つ `usecases` の座標データが不正な場合に露見しうる | 新しく共有される spec のノード座標（`x, y`）が重複していたり DAG を崩していたりすると、既存の描画ロジックがそのまま影響を受ける。共有前レビューでチェックする運用を敷く |
| Markdown / Gherkin レンダリング | 影響なし想定 | `renderMd` 等のパーサーはデータの出所を問わない。ただし外部由来の spec 内容が想定外の Markdown 記法を含む可能性はある |
| プロダクト切り替え（サイドバー / モバイルトップバー） | 影響なし想定。ただし新規プロダクトが増えると UI の項目数が増える | `PRODUCTS` 相当の一覧描画は件数非依存の実装のはずだが、大量プロダクト時のスクロール・折り返しは未検証 |
| `usePersistedState` によるローカル状態 | 影響なし | 本企画はサーバー側の共有を追加するのみで、localStorage の読み書き方式自体は変更しない |
| オンボーディング（`packages/onboarding`） | 影響なし想定 | `readSeen`/`writeSeen` は localStorage のまま。共有仕様の追加とは独立 |
| `pnpm build` / `pnpm typecheck` | CI 追加により新たに常時実行される | 今まで手元でのみ実行されていたビルドが CI ゲートになるため、既存の型エラー・lint エラーが顕在化する可能性がある。Phase 2 着手前に `pnpm build` がクリーンな状態を確認する |

### レスポンシブ

- 768px 境界での PC/スマホ レイアウト分岐（`useIsMobile`）は本企画で変更しないため、新規スクリーンショット確認は不要。ただし Phase 3 の「最終更新者」表示・共有URLコピーボタンを追加する場合は、モバイル幅でのヘッダー折り返しを確認する

### データ整合性

- 複数プロダクトの spec を同時共有した際も `documentId` のプロジェクトキー・連番形式（`assertUniqueDocumentIds`）が保たれているか
- 共有された spec の `usecases[].nodes[]` に同一 `x, y` 座標の重複がないか（DAG 前提のレイアウト崩れ防止）
- ループ・後戻りエッジが混入していないか（CI での自動検知は本企画のスコープ外。当面はレビューで担保する）

### デザインシステム整合・環境制約

- Phase 3 で追加する UI（最終更新者表示、共有URLコピー）が生のカラーコードを使わず `app-*` クラスまたは `var(--*)` を参照しているか
- `localStorage` / `sessionStorage` の新規利用を追加していないか（共有状態はビルド時データまたは Git 履歴由来とし、ブラウザストレージに依存させない）
- 新規外部ライブラリを追加していないか（GitHub Actions の標準アクションのみで完結しているか）

## 11. 未決事項（レビューで判断したいこと）

- 静的ホスティング先の選定（GitHub Pages / Cloudflare Pages / Vercel）。組織の GitHub Organization 設定・既存の CI 環境との相性を踏まえて決める必要がある
- 「オプトイン解除」の運用ルール（誰が・どのタイミングでプロダクトを共有可能と判断するか）を明文化するか、当面は各人の裁量に任せるか
- Phase 3 の `lastEditedBy` を本当に実装するか。Git ホスティング側（GitHub の blame 表示等）で代替できるなら SpecVault 本体への実装は不要という判断もありうる
- test-vault の `testcases/` を同様の方式で共有対象にする別企画を、この企画の完了後すぐに起こすか
