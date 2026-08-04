# 企画: 仕様⇔テストの実在検証と変更影響の可視化（トレーサビリティ基盤 v1）

| 項目 | 内容 |
| --- | --- |
| 起案日 | 2026-08-04 |
| テーマ | 仕様とテストの双方向トレーサビリティ |
| 想定規模 | M |
| ステータス | ドラフト（レビュー待ち） |

## 1. 課題（As-Is）

SpecVault にはすでに「仕様⇔テストの参照」が部分的に存在する。ただし現状は **リンクが張られているだけで、それが正しいか・最新かを誰も保証していない** 状態にある。

### 1-1. ナビゲーションは片道分、実在確認なしで存在する

- `apps/docs-vault/src/features/spec/SpecDetail.tsx` の `testVaultUrl()`（17-22行目）は `spec.id` から test-vault の URL を文字列組み立てするだけで、対応する `TestCase` が実際に存在するかを確認していない。存在しなければ「テストを見る」ボタンはリンク切れになる。
- `apps/test-vault/src/features/tests/TestCaseDetail.tsx`（16-19, 110-134行目）は `testcase.specId` があるときだけ「仕様を見る」ボタンを出すが、こちらも `specId` が指す Spec が実在するかは確認していない。
- どちらも「押してみるまで壊れているかわからない」導線であり、`extract-testcases` スキルが定めるファイル名一致規約（「出力ファイル名は必ず Spec のファイル名に合わせること」）を人手の規約以上に保証する仕組みがない。

### 1-2. 一覧画面でトレース状態が一切見えない

- `apps/docs-vault/src/features/spec/SpecList.tsx` はタイトル・ステータスドット・タグ数のみを表示し、その仕様に対応するテストがあるかどうかは出ない。
- `apps/test-vault/src/features/tests/TestCaseList.tsx` も同様に、対応する Spec の検証状態（`source.verifiedAt` の有無）は出ない。
- 結果として「テストが無い仕様」「仕様が無いテスト」を見つけるには、仕様書を1件ずつ開いてフロー/仕様タブを行き来するしかない。仕様数・テスト数が増えるほど破綻する。

### 1-3. 仕様変更 → テスト影響の検知が存在しない

- `scripts/check-spec-drift.mjs` は `Specification.codeRefs` を対象にしたコード側のドリフト検知のみを行う。`Specification.content` 内の `受け入れ条件（Gherkin形式）` ブロックが更新されても、対応する `TestCase.gherkin`（`apps/test-vault/testcases/**`）が古いままかどうかを検知する仕組みは存在しない。
- `extract-testcases` スキルは Spec → TestCase の **初回変換専用** であり（SKILL.md 12-27行目）、再同期・差分検知の手順を持たない。仕様のレビューで受け入れ条件を直しても、テスト側は放置されうる。

### 1-4. テスト失敗 → 仕様根拠の追跡がページ単位で止まる

- `TestCase.runs`（`packages/domain/src/testcase.ts`）はシナリオ単位で `pass/fail` を持つが、失敗シナリオから対応する Spec の該当箇所（受け入れ条件の該当 Scenario）へは飛べない。「仕様を見る」ボタンは Spec の先頭に着地するだけで、以降はレビュアーが目で該当箇所を探す必要がある。

### 1-5. データモデル上は片方向リンクの土台がすでにある

- `packages/domain/src/testcase.ts` の `TestCase.specificationId?: DocumentId`（コメント: 「任意: 対応する Specification の documentId」）と、実データ層の `TestCaseFile.specId?: string`（`apps/test-vault/src/schema.ts`）がすでに存在する。今回の企画はこれを **新設** するのではなく、**実在検証・可視化・ドリフト検知という運用機能を足りない部分にだけ追加する** ものである。

## 2. 誰の、どんな痛みか

SpecVault は「PM・デザイナー・開発者・QA が仕様を素早く探し、内容とフローを同じ文脈で確認する」閲覧ツールである（`apps/docs-vault/docs/product-spec/README.md`）。本企画が対象にするのはこのうち以下の利用文脈。

- **QA / レビュアー**: test-vault でテスト失敗（`overallStatus: "fail"`）を見つけたとき、「これは仕様通りの失敗（＝実装バグ）か、仕様が変わった結果の想定内失敗（＝テスト側の更新漏れ）か」をまず切り分けたい。現状は Spec を開いて自分で読み比べるしかない。
- **PdM / 仕様の書き手**: docs-vault で Spec の受け入れ条件（Gherkin）を書き直したとき、「このシナリオ、test-vault 側でテストが起票済みだったか」「更新が必要なテストはどれか」をレビュー前に把握したい。今は記憶とファイル名一致の規約に頼っている。
- **仕様の閲覧者全般**: 仕様一覧（SpecList）を眺めて「テストカバレッジがある仕様／まだない仕様」を一目で見分けたい。現状は各仕様を開かないとわからない。

## 3. 提案（To-Be）

「仕様とテストを自動で紐づける」機能ではなく、**既存の緩い紐づき（`specId`）を機械的に検証し、その結果を一覧・詳細画面に見える化する** ことに絞る。3つの柱:

1. **実在検証（Link Integrity）**: `specId` が指す Spec / Spec を指す TestCase が実在するかを CLI で機械チェックし、UI 側のリンクも「実在確認済みのときだけ有効なリンクとして描画」する。壊れたリンクを「押すまでわからない」から「一覧の時点でわかる」に変える。
2. **変更影響の可視化（Drift Awareness）**: Spec の Gherkin ブロックと TestCase の `gherkin` を突き合わせ、乖離があれば両画面に「要再同期」の警告バッジを出す。既存の `check-spec-drift.mjs`（コード側ドリフト検知）と対になる `check-trace-drift.mjs` を新設する。
3. **根拠への直接ジャンプ（Scenario Anchor）**: Spec の Gherkin ブロック内の各 `Scenario` に安定 id を振り、TestCase 詳細からその Scenario 直下へアンカージャンプできるようにする。フロー図・自動生成・自動同期には一切触れない。

いずれも「Spec と TestCase は別々のデータとして独立管理し、`specId` という1本の緩い参照だけで結ぶ」という既存設計（`design-decisions.md` の GherkinとフローのNoT連携の思想）を踏襲する。フロー図・Gherkin間の自動連携ではなく、**Spec の Gherkin と TestCase の Gherkin という同じ粒度同士の同期チェック**である点に注意（後述のスコープ参照）。

## 4. スコープ

### やること

- `specId` / `documentId` の実在検証スクリプト（`scripts/check-trace-links.mjs`）の新設。
- Spec 側 Gherkin ブロックと TestCase 側 `gherkin` のドリフト検知スクリプト（`scripts/check-trace-drift.mjs`）の新設。
- `TestCase`（domain）に同期確認用の任意フィールド `specGherkinSyncedHash` を追加。
- SpecList / SpecDetail に「対応テストの有無・同期状態」バッジを追加。
- TestCaseList / TestCaseDetail に「対応仕様の有無・同期状態」バッジを追加。
- Spec の Gherkin ブロック内 `Scenario` への安定アンカー付与と、TestCase 詳細からのジャンプリンク。
- `extract-testcases` スキルに、生成時 `specGherkinSyncedHash` を書き込むステップを追加。

### やらないこと（意図的に外すもの・理由つき）

| 除外項目 | 理由 |
| --- | --- |
| Spec ⇔ TestCase の自動生成・自動同期（Gherkin を検知して自動で書き換える） | `extract-testcases` の「Gherkin を勝手に書き換えない」原則に反する。差分の「検知」までに留め、修正は人間が行う。 |
| フロー図（ノード/エッジ）と Gherkin の自動連携 | CLAUDE.md・design-decisions.md で明示的に見送り済み。粒度が異なる（フローは地図、Gherkin は1本道）という既存判断を維持する。本企画が扱うのは Spec の Gherkin ブロックと TestCase の Gherkin という **同一粒度** の突き合わせであり、フロー図には触れない。 |
| AI による Gherkin 生成・要約 | CLAUDE.md の未実装方針（AI自動生成フロー等）に抵触しうるため対象外。差分表示はテキスト比較（ハッシュ）に留める。 |
| TestCase から複数 Spec への参照（多対多化） | `specId` は単一値のまま維持する。1つのテストが複数画面の Spec を横断するケースは現状データに存在せず、対応するとモデルが複雑化する。必要になった時点で改めて検討する。 |
| Mermaid インポート | CLAUDE.md で明示的に禁止。 |
| DB永続化・ログイン・権限管理 | `product-spec/README.md` のスコープ外方針を維持。 |
| SpecList のカード情報量を全面的に戻す（カテゴリ・更新日・UC数の復活） | `ui-review-and-next-steps.md` P1 の指摘だが本企画のテーマ外。ここでは「テスト有無バッジ」1項目のみ追加し、既存の軽量さを壊さない。 |

## 5. 想定データモデル / 型の変更

`packages/domain/src/testcase.ts` に任意フィールドを1つ追加する。既存フィールドの型・意味は変えない。

```typescript
// packages/domain/src/testcase.ts
export type TestCase = DocumentBase & {
  documentType: "TESTCASE";
  /** 任意: 対応する Specification の documentId（単一値）。例 "TAMUSITE-1" */
  specificationId?: DocumentId;
  /**
   * 追加: 最後に Specification の Gherkin ブロックと同期確認した際のハッシュ値。
   * check-trace-drift.mjs / extract-testcases が書き込む。undefined は「未確認」。
   * Spec 側の Gherkin ブロックの現在のハッシュと一致しなければ「要再同期」と判定する。
   */
  specGherkinSyncedHash?: string;
  gherkin: string;
  createdAt?: string;
  runs: TestRun[];
  checkedIds?: string[];
};
```

実データ層（`apps/test-vault/src/schema.ts` の `TestCaseFile`）にも同名フィールドを追加する。

```typescript
export type TestCaseFile = {
  documentId: DocumentId;
  title: string;
  specId?: string;
  /** 追加: 最後に対応 Spec の Gherkin ブロックと同期確認した時点のハッシュ値 */
  specGherkinSyncedHash?: string;
  tags: string[];
  gherkin: string;
  createdAt?: string;
  updatedAt?: string;
  runs?: TestRunFile[];
  url?: string;
  queryParams?: QueryParam[];
};
```

`Specification`（`packages/domain/src/specification.ts`）・`SpecFile`（`apps/docs-vault/src/schema.ts`）には変更を加えない。Spec 側は「参照される側」であり、逆参照の配列（`testCaseIds: string[]` のような）は持たせない。TestCase 側の `specId` から `testcases.filter(tc => tc.specId === spec.id)` でいつでも逆引きできるため、正規化を崩さずに済む（既存の `Project` が `Document` を持たない設計思想と一貫）。

ハッシュ計算はビルド時／CLI 実行時に Node 標準の `crypto.createHash("sha256")` で Spec の Gherkin ブロック本文（フェンス内テキストのみ、前後空白除去）から算出する。外部ライブラリは追加しない。

## 6. 画面・UXへの影響

すべて `packages/design-system` のトークン経由（`app-*` クラス / `var(--*)`）で実装し、既存コンポーネントのスタイルパターン（ステータスドット・`TagBadge` のポップオーバー方式）を踏襲する。新規の色を持ち込まず、既存の `status.color` / `var(--accent)` 系を再利用する。

### docs-vault

- **SpecList.tsx**: 各行のタグバッジの並びに、対応 TestCase が実在する場合のみ小さい `FlaskConical` アイコン（既存 import 済み・SpecDetail で使用中のアイコン）を追加。実在しなければ何も出さない（情報を足し算しすぎない）。
- **SpecDetail.tsx**: 既存の「テストを見る」ボタン（148-157行目）を、実在確認済みのときのみ有効なリンクとして描画し、ドリフトがあれば同じ位置に「要再同期」の淡色バッジ（`status.color` の review 相当色を再利用）を添える。実在しない場合はボタン自体を「テスト未作成」の非活性表示に変える。
- **Gherkin ブロックのレンダリング**（`features/markdown`）: 各 `Scenario` 行に `id="scenario-<slug>"` を付与する。表示の見た目（色分け）は変えない。

### test-vault

- **TestCaseList.tsx**: 各行に、対応 Spec が実在し `source`（検証済み情報）を持つ場合のみ小さい `CheckCircle2` アイコンを追加。仕様が存在しない、または見つからない場合は何も出さない。
- **TestCaseDetail.tsx**: 既存の「仕様を見る」リンク（110-134行目）を実在確認済みのときのみ有効化し、ドリフトがあれば警告バッジ「仕様が更新されています」を追加する。リンクの `href` にアンカー（`#scenario-<slug>`）を付与し、Spec 側の該当 Scenario へ直接ジャンプできるようにする。

### 影響しない画面

- FlowView / FlowCanvas / NodePanel（フロー図関連） — スコープ外。
- ScreenInfo（url/queryParams 表示） — 変更なし。
- Tokens 画面相当（デザインシステム確認） — 変更なし。

## 7. 段階的リリース計画

### Phase 1（S）— 実在検証とリンクの信頼性確保

- `scripts/check-trace-links.mjs` を新設。全 Spec / TestCase を走査し、①`specId` が実在の Spec を指しているか、②壊れている場合はどのファイルかを一覧出力する（`check-spec-drift.mjs` と同様の CLI 出力形式）。
- SpecDetail / TestCaseDetail の既存リンクを「実在確認済みのときだけ活性化」に変更（新規 UI 要素なし、既存ボタンの活性条件のみ変更）。
- 単体で価値が出る理由: これだけでもリンク切れの体験（クリックして初めて気づく）が解消される。

### Phase 2（M）— 一覧の可視化とドリフト検知

- SpecList / TestCaseList にバッジを追加（6章参照）。
- `scripts/check-trace-drift.mjs` を新設し、Spec の Gherkin ブロックと TestCase.gherkin のハッシュ差分を検知。
- `TestCase.specGherkinSyncedHash` フィールドを追加し、`extract-testcases` スキルに書き込みステップを追加。
- 単体で価値が出る理由: 一覧だけで「テストの有無」「同期状態」が見え、Spec を1件ずつ開かなくてよくなる。

### Phase 3（S）— シナリオ単位のジャンプ

- Spec 側 Gherkin ブロックの `Scenario` に安定アンカーを付与。
- TestCaseDetail の「仕様を見る」リンクにアンカーを付与。
- 単体で価値が出る理由: Phase 1/2 が無くても、単に「該当 Scenario へ飛べる」という体験改善として成立する（ただし実務上は Phase 1 の実在検証の後に出すのが自然なため、順序は上記の通り）。

## 8. 成功指標

**定量**

- `check-trace-links.mjs` が検出する「壊れたリンク」件数（初回計測 → 改善のベースライン）。ゼロを目指す運用指標であり、SpecVault 自体には合否判定 UI を作らない（CLI 実行結果で十分、スコープの逸脱を避ける）。
- `check-trace-drift.mjs` が検出する「要再同期」件数の推移。レビューサイクルごとに減っていくことが望ましい。

**定性**

- QA が「テスト失敗が仕様変更由来かどうか」を Spec を開かずに一覧バッジで一次判断できるようになったか（利用者ヒアリングで確認）。
- PdM が Spec のレビュー時に「対応テストがあるか」を SpecList 上で即座に確認できるようになったか。

**計測方法**: 両スクリプトは CI やローカルで手動実行する CLI であるため、`pnpm` スクリプトとして登録し、実行結果の件数を都度記録する運用とする（自動ダッシュボード化はスコープ外）。

## 9. リスクと対策

| リスク | 対策 |
| --- | --- |
| `specId` が旧 `id` 形式（`<projectId>-<filename>`）と新 `documentId` 形式（`<PROJECT_KEY>-<連番>`）の両方が併存し、実在検証のマッチングが複雑化する | `types.ts` に両者とも残っている現状（`id` は「Phase 5 で廃止予定」とコメントあり）を踏まえ、検証スクリプトは両形式を許容してマッチングする。廃止時期は本企画のスコープ外だが、11章の未決事項に記載する。 |
| Gherkin ブロックのハッシュ比較が、意味のない差分（空白・改行のみの変更）まで「要再同期」と誤検知する | ハッシュ計算前に前後空白のトリムと改行コード正規化を行う。誤検知が多い場合は Phase 2 の中で調整する。 |
| バッジ追加により SpecList / TestCaseList の情報密度が上がり、既存の「軽さ」が損なわれる（`ui-review-and-next-steps.md` の反省と矛盾） | バッジは「実在する場合のみ表示」「アイコン1つのみ」に絞り、ラベルテキストは付けない（モバイルでの `!isMobile &&` パターンと同様、必要な場面でのみテキスト表示）。 |
| `check-trace-drift.mjs` の実行にはビルド時の TS ファイル動的 import が必要で、`check-spec-drift.mjs` 同様に対象リポジトリが手元にない環境では実行できない | 既存の `check-spec-drift.mjs` も同様の制約を受け入れているため、同じ運用（ローカル/CI 実行前提、UI には出さない）を踏襲する。 |

## 10. テスト観点

### 新機能の正常系・異常系・境界値

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 実在するリンクの表示 | `specId` が実在する Spec を指す TestCase を開く | 「仕様を見る」リンクが活性表示される |
| 壊れたリンクの非表示 | `specId` が存在しない値の TestCase を開く | リンクが非活性、または表示されない（クリックしても404に遷移しない） |
| Spec 側にテストが無い場合 | どの TestCase からも参照されない Spec を開く | 「テストを見る」相当のバッジが出ない、または「テスト未作成」表示 |
| ドリフトなしの場合 | Spec と TestCase の Gherkin が一致するハッシュを持つ | 「要再同期」バッジが出ない |
| ドリフトありの場合 | Spec の Gherkin ブロックを変更後、TestCase 側を未更新のまま開く | 両画面に「要再同期」バッジが出る |
| 空白差分のみ | Gherkin 内の改行・空白だけを変更する | 誤って「要再同期」と判定されない（正規化後のハッシュが一致） |
| 1つの Spec に複数 TestCase が紐づく場合 | 同じ `specId` を指す TestCase が複数存在する | SpecList のバッジは「1件以上」を示すのみで件数の誤表示がない |
| Scenario アンカーの重複 | 同名の `Scenario` が同一 Spec 内に複数ある | アンカー id が衝突しないよう連番などでユニーク化されている |

### 既存機能への影響（リグレッション）

| 対象機能 | 確認内容 | リグレッションリスクの理由 |
| --- | --- | --- |
| 仕様書検索（SpecList の検索インクリメンタルサーチ） | バッジ追加後も検索結果の絞り込みが従来通り動く | SpecList の行レイアウトに要素を追加するため、flex 崩れで検索結果表示自体は変わらないか確認要 |
| タグフィルター | タグ数バッジ（`TagBadge`）の位置・ホバー挙動が変わらない | 新規バッジを同じ行に追加するため、既存 `TagBadge` の `onMouseEnter`/ポータル位置計算に干渉しないか確認要 |
| カテゴリ・ステータス表示 | ステータスドット・カテゴリラベルの表示が崩れない | 既存表示要素の隣に新規要素を足すため、幅超過時の `text-overflow: ellipsis` 挙動に影響しないか確認要 |
| フロービューア（タブ切り替え・ノード選択） | 「フロー」タブの挙動・ノード選択に変化がない | 本企画は「仕様書」タブとその外側のヘッダーのみを触るため、影響が波及しないことを明示的に確認する |
| Markdown/Gherkin レンダリング | 既存の見出し・箇条書き・テーブル・コードブロック・Gherkin ハイライトの見た目が変わらない | `Scenario` 行にアンカー id を付与する変更が、既存のキーワード色分け（緑/青/紫/オレンジ）に影響しないか確認要 |
| プロダクト切り替え | プロダクトを切り替えた際、バッジの実在判定が新しいプロダクトのデータで再計算される | 実在判定を `useMemo` でキャッシュする場合、依存配列に `projectId` を含め忘れると古いプロダクトの判定が残る |
| test-vault のシナリオ実行・履歴表示（`TestRunHistory`, `GherkinEditor`） | 実行・チェック操作、履歴表示が従来通り動く | ヘッダー部分に新規バッジ・リンクを追加するため、既存のタブ切り替え（Gherkin/履歴）や `dirty` 状態表示に干渉しないか確認要 |
| `check-spec-drift.mjs` の既存動作 | 新スクリプト追加後も、既存のコード側ドリフト検知が従来通り動く | 別ファイルとして新設するため直接の依存はないが、`project.ts` の読み込みロジックを流用する場合は重複実装によるロジックのズレに注意 |

### レスポンシブ

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| 768px 未満（モバイル） | SpecList/TestCaseList のバッジがモバイルカードでも崩れず表示される | 既存の `isMobile` 分岐パターン（アイコンのみ／アイコン＋ラベル）を踏襲し、レイアウト崩れがない |
| 768px 境界の切り替え | ウィンドウリサイズで PC⇔モバイルが切り替わる瞬間 | バッジ表示・非表示が既存の `useIsMobile()` の切り替えと同期し、ちらつきや消失がない |

### データ整合性

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| documentId 一意性との整合 | `assertUniqueDocumentIds` の検証が本企画の変更後も従来通り機能する | 新規フィールド追加のみで documentId 生成ロジックには触れていないため影響なし。念のためロード時エラーが出ないことを確認 |
| specId 形式の揺れ | 旧 `id` 形式・新 `documentId` 形式どちらの `specId` でも実在検証が正しく解決する | 9章のリスクで挙げた形式併存が誤検知を生まないことを確認 |
| ハッシュ未設定（`specGherkinSyncedHash` が undefined）の扱い | 既存の TestCase データ（本企画導入前に作成されたもの）を開く | 「未確認」として扱われ、「要再同期」の誤警告にならない（エラーにもならない） |
| フロー図データへの非干渉 | ノード座標重複なし・DAG 成立の既存検証ロジックに変更がない | 本企画はフロー図（`usecases`/`nodes`/`edges`）に一切触れないため、既存のフロー関連データ構造・検証は無傷であることを確認 |

### デザインシステム整合・環境制約

| 観点 | 確認内容 | 期待結果 |
| --- | --- | --- |
| トークン直書きの有無 | 新規バッジ・警告表示の色指定 | すべて `app-*` クラスまたは `var(--*)` 経由。生のカラーコード（`#`）を直書きしていない |
| 新規アイコンの調達 | `FlaskConical`/`CheckCircle2` など | 既存で import 済みの `lucide-react` アイコンを再利用し、新規パッケージを追加しない |
| localStorage/sessionStorage の不使用チェック | 実在判定・ドリフト判定の結果をブラウザに永続化していないか | 判定はビルド時データ（`import.meta.glob` でロードされる Spec/TestCase）から都度計算するのみで、ストレージに依存しない |
| 外部ライブラリ非依存 | ハッシュ計算・差分検知の実装 | Node 標準 `crypto` モジュールのみを使用し、`package.json` に新規依存を追加していない |

## 11. 未決事項（レビューで判断したいこと）

1. **`specId` の形式統一時期**: `Spec.id`（旧形式）は `types.ts` で「Phase 5 で廃止予定」とコメントされている。本企画の実在検証は両形式を許容する前提で設計したが、廃止のタイミングと本企画のリリースの前後関係をどう調整するか。
2. **バッジの粒度**: SpecList に出す「テスト有無」バッジを「有/無」の2値にするか、「同期済み/要再同期/無」の3値にするか。3値にすると情報量は増えるが、`ui-review-and-next-steps.md` が指摘した「軽さ」とのバランスをどこまで許容するか判断を仰ぎたい。
3. **ドリフト検知のトリガー**: `check-trace-drift.mjs` を CI に組み込むか、手動実行のみに留めるか。CI 化する場合、失敗時の扱い（ビルドを止めるか警告に留めるか）を決める必要がある。
4. **1 Spec に複数 TestCase が対応するケースの表示**: 現状データでは想定していないが、将来発生した場合に SpecList のバッジ表示（件数を出すか出さないか）をどうするか、方針だけ先に決めておきたい。
