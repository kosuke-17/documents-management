# コード連携構想 — Specification の正しさ検証とテストケース網羅化

調査日: 2026-07-02
目的: specification-vault / testcase-vault のデータ（Specification・TestCase）をソースコードと接続し、
「コードを確認しながら仕様が正しいことを検証できる」「テストケースを網羅的に作れる」状態を目指すために必要なことの整理。

---

## 1. 現状のトレーサビリティ連鎖

現在あるのは一方向のパイプライン:

```
コード →(/discover-screens + /extract-specification)→ Specification →(/extract-testcases)→ TestCase → TestRun
```

### 確認できた事実

- **コード → Specification**: スキルで生成されるが、生成した瞬間のスナップショット。
  Specification 側には「どのリポジトリの・どのコミット時点のコードから作ったか」が構造化データとして残っていない。
  - 例: `apps/specification-vault/specifications/okamu-agent/chat.ts` の「使用コンポーネント」節に
    `web/src/components/Sidebar.tsx` 等のパスが書かれているが、Markdown 本文中の文字列であり機械的に辿れない。
  - Specification スキーマ（`apps/specification-vault/src/schema.ts`）が持つのは
    `title / category / tags / status / updatedAt / url / content / usecases` のみ。
    `url` は画面ルート（例 `/session/:id`）であってコード参照ではない。
- **Specification → TestCase**: `specificationId` で接続されている（例: testcase-vault の `chat.ts` が `specificationId: "okamu-chat-001"`）。
  ただし `/extract-testcases` は設計上「コードを読まない」。
  テストケースの網羅性は Specification の Gherkin の網羅性が上限になる。
  - 対象スコープも「Specification 1件 = TestCase 1件（Feature 単位）」であり、コード由来のシナリオ追加は行われない。
- **逆方向（コード変更 → Specification の陳腐化検知）**: 仕組みが存在しない。
- **既知の関連ギャップ**（testcase-vault 監査 2026-06-29 より）:
  - specificationId リンクが非クリッカブル（`<span>` 表示のみ、specification-vault への遷移なし）
  - データ揮発性・削除機能なし等（本構想とは別軸だが、トレーサビリティ UI 整備時に合流する）

### 結論

ゴールに対して欠けているのは **「コード側へのアンカー」と「それを使った検証・充実のループ」** の2つ。

---

## 2. 必要なもの（4段階）

### Phase 0: コードへの接続点をデータモデルに持たせる（土台）

1. **プロダクト → リポジトリ対応表**
   `product.ts`（または別ファイル `source.ts`）に対象コードベースの場所を持たせる。
   ```ts
   repo: { path: "~/okamu-agent", defaultBranch: "main" }
   ```
2. **Specification スキーマに構造化 `codeRefs` を追加**
   本文に埋まっているファイルパスを型で持つ:
   ```ts
   codeRefs: [{ path: string, note?: string }]
   ```
   UI ではコード参照リストとして表示可能になる。
3. **鮮度メタデータ**
   ```ts
   source: { commit: string, verifiedAt: string }
   ```
   「この仕様はこの時点のコードに対して正しいと確認済み」という主張の記録場所。

### Phase 1: 仕様の正しさを検証するループ（spec ⇄ code）

4. **`/verify-specification` スキル（新規）**
   Specification の各主張（画面構成・ユーザーアクション・Gherkin の各 Scenario）を対象コードで裏取りし、
   `確認済み / コードと乖離 / コードから判断不能` の判定レポートを出す。
   - 乖離があれば Specification の修正案を提示、通れば `source.commit` を更新。
   - 既存の `status`（approved/review/draft）とは**別軸**で「コード検証済みか」を持つ。
5. **ドリフト検知スクリプト（AI 不要の純スクリプト）**
   `codeRefs` のファイルが `source.commit` 以降に変更されたかを
   `git diff --name-only <commit>..HEAD` で判定し、「再検証が必要な Specification 一覧」を出力。
   CI や `/verify-specification` の入口として使える。

### Phase 2: テストケースの網羅化（code → testcase）

6. **コードを読む `/enrich-testcases` スキル（新規）**
   既存の `/extract-testcases`（Specification 転記専用）はそのまま残す。
   新スキルはコードの分岐・エラーハンドリング・空状態・境界値を読み、
   「Specification の Gherkin に載っていないシナリオ」を提案・追記する。
   - 例: okamu-agent の chat Specification の Gherkin は送信・中断・新規作成のみだが、
     コードを読めば「送信失敗時」「空メッセージ送信」「セッション ID 不正」等が拾えるはず。
7. **カバレッジマトリクス**
   Specification の Scenario × testcase-vault の Scenario の対応表。
   「Specification にあるがテストケースにないシナリオ」「その逆」を検出する整合チェック。
   specificationId の逆引き（非クリッカブル問題の解消）もここに含む。

### Phase 3（将来・任意）: 実行可能テストへの接続

8. Gherkin → Playwright 等の自動テスト生成。
   TestCase に `automatedRef` を持たせ、手動チェック（checkedIds / TestRun）と
   自動実行結果を同じ履歴に統合する。
   「網羅的に作れる」→「網羅的に回る」への拡張。まずは Phase 1–2 で十分価値が出る。

---

## 3. 着手順の提案

最小 PoC: **Phase 0 のスキーマ拡張 + okamu-agent の chat Specification 1件だけで `/verify-specification` を回す**。
1件で検証レポートの形が固まれば、スキル化して横展開するだけになる。

## 4. 未決事項（要確認）

1. ~~**対象リポジトリの所在**~~ → 解決済み。`~/okamu-agent`・`~/tamusite-next` にローカル存在を確認（2026-07-03）。
2. **検証結果の置き場**: Specification 本体に書き戻す（`source.commit` 更新＋乖離は content 修正）か、
   検証レポートを別成果物として残すか。
   → 推奨: 前者 + specification-vault UI に「最終検証日時 / コミット」を表示。**Phase 0 PoC でこの方式を採用済み。**
3. **網羅性の基準**: Phase 2 の「網羅」の範囲。
   → 推奨: UI 操作の分岐網羅まで。コード内部のユニットレベルは Specification のスコープ（画面単位）と合わない。

## 5. 実装状況（2026-07-03）

Phase 0 をひとまず okamu-agent の chat Specification 1件で実装した（PoC）。

- **スキーマ拡張**: `apps/specification-vault/src/schema.ts` / `types.ts` に
  `ProductFile.repo`（リポジトリ位置）、`SpecificationFile.codeRefs`（コード参照リスト）、
  `SpecificationFile.source`（検証コミット・検証日時）を追加。`loader.ts` で Specification に渡すよう修正。
- **データ投入**: `specs/okamu-agent/product.ts` に `repo: { path: "~/okamu-agent", defaultBranch: "main" }`
  を追加（あわせて旧仕様の `tokens` 残骸を除去）。`specs/okamu-agent/chat.ts` に `codeRefs` / `source` を追加。
  - 実際に `~/okamu-agent` を読んで検証したところ、Specification 本文が参照していたパス（`web/src/...`）が
    実際のコード（`src/web/src/...`）と**乖離していた**ことが判明し、修正した。
    Phase 1 で自動化したい「コードとの突き合わせ」が価値を持つことを PoC レベルで確認できた。
- **UI**: `SpecificationDetail.tsx` に「検証済み `<commit>` · `<verifiedAt>`」バッジと
  「コード参照」パネル（codeRefs 一覧）を追加表示。
- **ドリフト検知スクリプト**: `scripts/check-specification-drift.mjs`。
  Node 25 の TS 型ストリッピングで spec ファイルを直接 import し、
  `codeRefs` の各ファイルを `git diff --name-only <source.commit>..HEAD` で確認、
  変更されていれば再検証が必要な Specification として一覧表示する（AI 不要）。
  実行: `node scripts/check-specification-drift.mjs`

## 6. Phase 1 スキル化 + 全展開（2026-07-03 追記）

`/verify-specification` スキルを `.claude/skills/verify-specification/SKILL.md` として作成し、
その手順で okamu-agent・tamusite の残り全 Specification（15件）にサブエージェントを並列起動して展開した。

- **`tamusite/product.ts`** にも `repo: { path: "~/tamusite-next", defaultBranch: "main" }` を追加
  （旧 `tokens` 残骸も除去）。
- **okamu-agent/session-list.ts**: `SessionListPage` はコード上存在するが、実際のルーティングでは
  `/` が常に `/session/new` にリダイレクトされ**どのルートにもマウントされていない**ことが判明。
  Specification の「概要」をこの実態に合わせて修正。
- **tamusite 側で見つかった主な乖離**（一部）:
  - `ai-roi-usage-events.ts`: `url` が `/ai-roi/usage` と誤記。実ルートは `/ai-roi/usage-events`
  - `ai-roi-dashboard.ts`: 存在しない `queryParams`（period, tab）の記述、警告エリア空状態の記述誤り
  - `home.ts`: タブラベル「エージェント」→実際は「本人に聞く」、存在しない「詳細ボタン」の記述、
    「リセットボタン」→実際は「別の質問を選ぶ」
  - `world-map.ts` / `world-map-stage.ts`: `url` が `/world-map` 系だったが実ルートは `/world-map-1` 系
- 全 16 件の Specification（okamu-agent 2 + tamusite 14）に `codeRefs` と `source` を追加。
  aurora の Specification のみ `repo` 未設定のため対象外（想定どおり）。
- 検証後 `npx tsc --noEmit` / `vp build` はエラーなし。
  `node scripts/check-specification-drift.mjs` は「16 件チェック / 0 件が再検証必要 / 1 件スキップ」で完走。

### 未実装（Phase 2 以降）

- `/enrich-testcases` スキル（コードを読んでテストケースの網羅性を上げる）— 未着手。
- カバレッジマトリクス（Specification Scenario × TestCase Scenario の対応表）— 未着手。
- typecheck を実行すると、`specs/` 配下の多くのファイルが `url` という schema.ts 未定義の
  フィールドを持っていることが判明した（既存のドリフト、今回の変更とは無関係）。
  `apps/specification-vault/tsconfig.json` の `include` が `src` のみで `specs/` を含まないため
  ビルドでは検出されない。将来 `specs/` も型チェック対象に含めるか、`url` を正式にスキーマへ
  追加するかの判断が必要。
