# ドメインモデル整理計画 — Document / DocumentType / documentId の導入

策定日: 2026-07-30
対象: `apps/docs-vault`・`apps/test-vault`・`packages/*`・`.claude/skills/`・`scripts/`

---

## 1. 背景 — 何が「わかりにくい」のか

現状の語彙は **アプリ単位で分裂しており、共通の上位概念が存在しない**。

| 層                   | docs-vault (5173)            | test-vault (5174)                 | 共通の抽象                     |
| -------------------- | ---------------------------- | --------------------------------- | ------------------------------ |
| ディレクトリ         | `specs/<product>/*.ts`       | `testcases/<product>/*.ts`        | なし                           |
| ドメイン型           | `Spec` (`src/types.ts`)      | `TestCase` (`src/types.ts`)       | **なし（別ファイル・別定義）** |
| ファイル型           | `SpecFile` (`src/schema.ts`) | `TestCaseFile` (`src/schema.ts`)  | **なし**                       |
| ローダー             | `src/loader.ts`              | `src/loader.ts`                   | **なし（ほぼ同型なのに重複）** |
| feature ディレクトリ | `features/spec/`             | `features/tests/`                 | なし                           |
| URL セグメント       | `/spec/...`                  | `/test/...`（`basename="/test"`） | なし                           |
| package 名           | `specvault`                  | `test-vault`                      | `@specvault/*`                 |

識別子の出現数（`apps` / `packages` / `scripts` / `docs`、node_modules・dist 除く）:

- `Spec` 307 / `spec` 354 / `TestCase` 89 / `testcase` 77
- `Product` 系 **309**
- `Document` / `document` **12 件（すべてドメイン外の一般語）** — ドメイン語として未使用＝空いている
- `project` **7 件（すべてドメイン外**: GitHub Project の話・外部 URL・旧 jsx のサンプル文字列**）** — 空いている

**問題の本質**: `spec` / `test` / `docs` は「アプリの名前」であって「ドメインの名前」ではない。
コアの抽象（= Document）が型としてどこにも存在せず、具体（Specification / TestCase）が
アプリ境界と癒着している。

### 現状の id は「データに持たれておらず、パスから機械生成」されている

```
apps/docs-vault/src/loader.ts:27-29
  ../specs/aurora/auth-flow.ts → productId="aurora", id="aurora-auth-flow"
apps/test-vault/src/loader.ts:21-23  （同一ロジック）
```

- **データファイル自身は id フィールドを持たない**（`SpecFile` / `TestCaseFile` に id がない）
- 現状の id は `<productId>-<ファイル名>` という**暗黙の規約**で、一意性はファイルシステムが保証
- **採番番号の概念はコードベース上ゼロ**

### 実バグ 1 件（本計画の必要性を裏付ける）

```
apps/test-vault/testcases/okamu-agent/chat.ts:18
  specId: "okamu-chat-001"   ← 手書き。旧採番方式の残骸
```

docs-vault 側の実 id は `okamu-agent-chat` なので、**この specId はどの Spec にも解決しない**
（他 14 件は `tamusite-*` でパス由来 id と偶然一致している）。
`apps/test-vault/src/schema.ts` のコメント例も `specId: aurora-auth-001` と採番前提のまま。
**規約が暗黙であるために壊れても気づけない**という構造的欠陥の実例。

### 既存の意思決定との関係（重要）

`projects-wiki/projects/documents-management/decisions.md`:

> **2026-06-29: URL ↔ 内部 id 変換をルーティング層に集約（プロダクト名の動的セグメント化）**
> 選択肢 **(a) id 生成規則自体を変える** / (b) ルーティング層で URL↔id 相互変換
> → **(b) を採用**。理由は「影響範囲が最小」

本計画は一度却下された **(a) 側に踏み込む**。当時の論点は URL 表示の見た目のみで、
**ドメイン語彙の曖昧さは論点になっていなかった**ため、動機が異なる再決定として扱う。
`documentId` / `documentType` / `project` という語彙についての過去決定は存在しない（全 40 件確認済み）。

---

## 2. 決定事項

| 項目               | 決定                                                                       | 備考                                            |
| ------------------ | -------------------------------------------------------------------------- | ----------------------------------------------- |
| コアの抽象         | **`Document`**                                                             | Specification / TestCase の上位概念             |
| 具体の判別子       | **`DocumentType`** = `SPECIFICATION` \| `TESTCASE`                         | 大文字スネークの列挙                            |
| 一意識別子         | **`documentId`** = `<PROJECT_KEY>-<連番>` 例 `TAMUSITE-1`                  | Backlog の issue key と同じ発想                 |
| 採番スコープ       | **project 単位の連番**。SPECIFICATION と TESTCASE は**同一番号空間を共有** |                                                 |
| 最上位グルーピング | `product` → **`project`** にリネーム（309 箇所）                           | Backlog の projects/issues の比喩に語彙を揃える |
| URL                | **`/spec/TAMUSITE/1`** / **`/test/TAMUSITE/16`**                           | project 名の二重出現なし                        |
| 仕様への参照       | `specId` を廃止し **`specificationId?: DocumentId`**（単一値）へ           | TestCase 固有フィールド                         |
| 型の置き場         | **`packages/domain`（`@specvault/domain`）を新設**                         | 2 アプリの重複を解消                            |

### documentId の形式

```
TAMUSITE-1
└──┬───┘ └┬┘
   │       └─ project 内の連番（1 始まり）
   └───────── project キー（大文字）
```

- **パースは「最後のハイフンで分割」**。`OKAMU-AGENT-1` のようなハイフン含みキーでも安全。
  現行の `id.slice(productId.length + 1)` という長さベース抽出の脆さが**構造的に解消**される。
- project キーは `projectId` の大文字化で自動導出（`tamusite`→`TAMUSITE`、`okamu-agent`→`OKAMU-AGENT`）。
  `project.ts` に任意の `key` を置けば上書き可能（`OKAMU-AGENT` を短縮したくなった場合の逃げ道）。
  **初期移行では上書きを使わない。**

### URL 設計

| アプリ     | ルート                                         | documentId の復元            |
| ---------- | ---------------------------------------------- | ---------------------------- |
| docs-vault | `/spec/:projectKey/:seq`                       | `` `${projectKey}-${seq}` `` |
| test-vault | `/test/:projectKey/:seq`（`basename="/test"`） | 同上                         |

`documentId` が全体で一意なので、URL ↔ 内部 id の変換はこの単純な連結／最終ハイフン分割のみになる。

### 採番の割り当て見込み（実ファイル数ベース）

| project キー  | SPECIFICATION | TESTCASE | 採番範囲                      |
| ------------- | ------------- | -------- | ----------------------------- |
| `TAMUSITE`    | 14            | 14       | `TAMUSITE-1` 〜 `TAMUSITE-28` |
| `OKAMU-AGENT` | 2             | 1        | `OKAMU-AGENT-1` 〜 `-3`       |
| `AURORA`      | 1             | 0        | `AURORA-1`                    |

合計 32 ファイル。割り当て順は「SPECIFICATION（パス昇順）→ TESTCASE（パス昇順）」で決定論的に行う。

---

## 3. 確定した細目

1. **仕様への参照は単一値 `specificationId`**
   `relatedDocumentIds`（配列）案は破棄。TESTCASE から対応する SPECIFICATION を
   `specificationId: DocumentId` の**単一値**で指す。値は documentId（例 `TAMUSITE-1`）。
   共通の `DocumentBase` には置かず、**TestCase 固有フィールド**として定義する。
   - 帰結: 1 仕様に複数テストを紐づける場合は、テスト側から同じ `specificationId` を
     指す形（N:1）で表現する。仕様側からは逆引きで解決する。

2. **`ProductId` union の `forge` / `lumis` は削除する**
   ディレクトリ実体は既に削除済み。`apps/docs-vault/src/types.ts:1` の union 型に
   残っている両者を Phase 2 のリネーム時に併せて削除する。

3. **untracked ファイルも書き換える**
   `.gitignore` されている 30 ファイルも移行対象に含める。git の巻き戻しが効かないため、
   実行前バックアップと `--dry-run` を必須の手順とする（第 7 節参照）。

---

## 4. 影響範囲（実測）

### id 規則の変更で必ず動く 4 ファイル・5 箇所

| 箇所                                                          | 現在の内容                                                                | 変更後                                                  |
| ------------------------------------------------------------- | ------------------------------------------------------------------------- | ------------------------------------------------------- |
| `apps/docs-vault/src/App.tsx:20-23`                           | `useMatch("/spec/:productId/:fileId/*")` → `` `${productId}-${fileId}` `` | `/spec/:projectKey/:seq` → `` `${projectKey}-${seq}` `` |
| `apps/docs-vault/src/App.tsx:84-85`                           | `specPath()` = `id.slice(productId.length + 1)`                           | **削除**（最終ハイフン分割に置換）                      |
| `apps/docs-vault/src/features/spec/SpecDetail.tsx:16-21`      | test-vault へのクロスリンク（同じ slice）                                 | **slice 削除**                                          |
| `apps/test-vault/src/App.tsx:22`                              | `id.startsWith(...) ? id.slice(productId.length+1) : id`                  | **削除**                                                |
| `apps/test-vault/src/features/tests/TestCaseDetail.tsx:16-18` | docs-vault へのクロスリンク（同じ slice）                                 | **slice 削除**                                          |

→ **長さベース抽出 4 箇所がすべて消える**のが本改修の最大の副作用（改善）。

### id は UI に表示されていない

`SpecList.tsx` / `TestCaseList.tsx` / `FirstView.tsx` を確認した結果、id は
**React の `key` と URL・照合キーとしてのみ使用**され、画面上に一切表示されていない。
→ 可読 id を導入しても表示の後退はなく、**「人が会話で参照できる ID」という新しい価値が生まれる**
（現状はそれが存在しない）。UI への ID 表示は本計画のスコープ外とし、別途検討する。

### データファイル

- `apps/docs-vault/specs/*/*.ts` 17 ファイル
- `apps/test-vault/testcases/*/*.ts` 15 ファイル
- `loader.ts` × 2 をパス由来生成から明示 id 読み取りへ

> ⚠️ **`.gitignore` 注意**: `apps/docs-vault/specs/*`（`aurora` のみ例外）と
> `apps/test-vault/testcases/` は **git 管理外**。移行対象 32 ファイルのうち
> **追跡されているのは `specs/aurora/` の 2 件のみ**で、残り 30 件は untracked。
> **untracked も書き換える方針で確定**しているため、`git checkout` による巻き戻しは効かない。
> 移行スクリプトは `--dry-run` を既定とし、`--write` 時はスクラッチパッドへ
> `specs/` `testcases/` を丸ごとコピーしてから書き込む。

### 周辺追随

- `.claude/skills/extract-spec`・`extract-testcases`・`verify-spec`
  （`--product` / `--spec <specId>` 引数と id 生成ロジック）
- `.claude/skills/HOWTO-spec-extraction.md`（`specs/<productId>/<screen-id>.ts` の記述）
- `scripts/check-spec-drift.mjs`
- `apps/docs-vault/DESIGN.md` / `docs/code-spec-integration-plan.md` / `CLAUDE.md`
- `apps/test-vault/docs/TESTCASE-DESIGN.md`

---

## 5. 実装フェーズ

各フェーズ終了時に型チェックと実機確認を行い、**フェーズ単位でコミットを分離**する
（decisions.md 2026-06-29「ステージを明示管理してコミット分離を標準化」に従う）。

### Phase 1 — `packages/domain` 新設

`@specvault/domain` を作成し、以下を集約する。

```ts
export type DocumentType = "SPECIFICATION" | "TESTCASE";

export type ProjectKey = string; // 例 "TAMUSITE"
export type DocumentId = string; // 例 "TAMUSITE-1"

export type DocumentBase = {
  documentId: DocumentId;
  documentType: DocumentType;
  projectId: ProjectId;
  title: string;
  tags: string[];
  updatedAt: string;
  url?: string;
  queryParams?: QueryParam[];
};
```

- `formatDocumentId(projectKey, seq)` / `parseDocumentId(id)`（最終ハイフン分割）
- `projectKeyOf(project)`（`key` 明示 → なければ `projectId.toUpperCase()`）
- `assertUniqueDocumentIds(docs)` — 重複・欠落・形式不正を**ロード時に throw**

`Specification` / `TestCase` は `DocumentBase` を拡張した型としてここに置く。

```ts
export type Specification = DocumentBase & {
  documentType: "SPECIFICATION";
  category: string;
  status: SpecStatus;
  content: string;
  usecases: Usecase[];
  codeRefs?: CodeRef[];
  source?: SpecSource;
};

export type TestCase = DocumentBase & {
  documentType: "TESTCASE";
  specificationId?: DocumentId; // 対応する SPECIFICATION の documentId（単一値）
  gherkin: string;
  runs: TestRun[];
  checkedIds?: string[];
};

export type Document = Specification | TestCase; // documentType による判別可能ユニオン
```

**検証**: 単体で型チェックが通り、両アプリからの import 解決を確認。

### Phase 2 — `product` → `project` リネーム

- `ProductId`→`ProjectId`、`Product`→`Project`、`products`→`projects`、`productId`→`projectId`
- `specs/<project>/product.ts` → `specs/<project>/project.ts`（両アプリ）
- `ProductFile`→`ProjectFile`
- **`ProjectId` union から `forge` / `lumis` を削除**
- URL の `:productId` → `:projectKey`（Phase 5 で最終形にするため、ここでは変数名のみ）

**検証**: 型チェック＋両アプリ起動。この時点では機能変更なし（純粋なリネーム）。

### Phase 3 — `documentId` の明示付与

1. `scripts/assign-document-ids.mjs` を作成（`--dry-run` 既定、`--write` で書き込み）
   - project ごとに「SPECIFICATION（パス昇順）→ TESTCASE（パス昇順）」で連番を割り当て
   - 既に `documentId` を持つファイルは**再採番しない**（冪等）
   - 次に空いている番号を報告する `--next <project>` モードも用意（新規作成時に使う）
2. 32 ファイルに `documentId` / `documentType` を追加
3. `loader.ts` × 2 をパス由来生成から明示 id 読み取りへ変更し、
   `assertUniqueDocumentIds` を通す（欠落・重複はビルド時に失敗させる）

**検証**: 全 32 件が一意な documentId を持ち、ロード時エラーなし。旧 URL はまだ動作する状態。

### Phase 4 — `specId` → `specificationId`

- `schema.ts`（test-vault）から `specId` を削除し `specificationId` を追加
- テストケース 15 ファイルの `specId` 値を対応する documentId に変換
- **`okamu-chat-001` の壊れたリンクをここで解消**（`OKAMU-AGENT-1` 相当へ）
- クロスリンク UI 2 箇所（`SpecDetail.tsx` / `TestCaseDetail.tsx`）を documentId 参照に変更
- 「対応が無い場合は not-found を明示」する既存挙動を維持
  （decisions.md 2026-06-29「別プロダクトへフォールバックしない」）

**検証**: 全 15 件の双方向リンクを実機で踏み、not-found ケース（`AURORA-1`）も確認。

### Phase 5 — URL 体系の切り替え

- docs-vault: `/spec/:projectKey/:seq`
- test-vault: `/test/:projectKey/:seq`
- **長さベース slice 4 箇所を削除**し、`parseDocumentId` / `formatDocumentId` に一元化
- 解決不能な URL は既存方針どおり not-found を明示

**検証**: deep link・戻る/進む・状態復元・クロスリンクを両アプリで確認。

### Phase 6 — 周辺追随

- `.claude/skills/` 3 スキルの引数・生成ロジック・ドキュメントを新語彙へ
  （`--project <projectId>` / `--document <documentId>`、生成時は `--next` で採番）
- `scripts/check-spec-drift.mjs`
- `CLAUDE.md`・`DESIGN.md`・`docs/code-spec-integration-plan.md`・`TESTCASE-DESIGN.md`

**検証**: `/verify-spec` を 1 件実行して新引数で動作することを確認。

---

## 6. スコープ外（今回やらないこと）

> ⚠️ **2026-07-31 更新**: 下記のうち「ディレクトリ名のリネーム」「アプリ名・package 名の
> リネーム」は **第 9 節（Phase 7〜10）でスコープに戻した**。ブランド改称も併せて決定済み。

- **UI への documentId 表示**（バッジ等）— 価値はあるが別デザイン判断が必要
- ~~**ディレクトリ名 `specs/` `testcases/` のリネーム**~~ → Phase 8 で実施（第 9 節）
- ~~**アプリ名 `docs-vault` / `test-vault` と package 名のリネーム**~~ → Phase 8・9 で実施（第 9 節）
- **`loader.ts` の共通化** — Phase 1 で型は共有するが、glob パスがアプリ固有なため
  実装統合は後続とする
- **番号の永続レジストリ** — 現状は「ファイル内の documentId が正」で足りる。
  削除後の番号再利用を防ぐ必要が出たらレジストリ導入を検討

---

## 7. リスクと対策

| リスク                                                                                                      | 対策                                                                                                                         |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 移行対象 32 件のうち 30 件が git 管理外（`.gitignore`）で巻き戻せない。**untracked も書き換える方針で確定** | 移行スクリプトは `--dry-run` 既定。`--write` 実行時は `specs/` `testcases/` をスクラッチパッドへ丸ごとコピーしてから書き込む |
| project 単位連番のため仕様とテストの番号が一致しない                                                        | `specificationId` による明示参照に置換（Phase 4）。暗黙の一致に依存しない                                                    |
| 既存 URL（ブックマーク・共有リンク）が全て変わる                                                            | 個人利用ツールのため許容。必要なら旧 URL からのリダイレクトを Phase 5 で追加                                                 |
| 309 箇所のリネームによる取りこぼし                                                                          | Phase 2 を純粋リネームとして独立させ、型チェックで網羅性を担保                                                               |
| 番号の手動採番ミス                                                                                          | `assertUniqueDocumentIds` をロード時に必ず通し、重複はビルド失敗にする                                                       |

---

## 8. 完了条件

- [ ] `@specvault/domain` に `Document` / `DocumentType` / `documentId` が集約されている
- [ ] 全 32 ドキュメントが `<PROJECT_KEY>-<連番>` 形式の一意な `documentId` を持つ
- [ ] `documentType` が `SPECIFICATION` / `TESTCASE` で判別できる
- [ ] URL が `/spec/TAMUSITE/1` / `/test/TAMUSITE/16` 形式で動作する
- [ ] `id.slice(productId.length + 1)` がコードベースから消えている
- [ ] `specId` が消え、全クロスリンクが `specificationId` 経由で動作する（`okamu-chat-001` 解消）
- [ ] `product` 系の語がドメイン語彙として残っていない（`forge` / `lumis` も削除済み）
- [ ] スキル・スクリプト・ドキュメントが新語彙に追随している

---

# 第 II 部 — 略語の全廃とブランド改称

追記日: 2026-07-31
動機: 「`spec` / `docs` / `test` という省略をやめ、`specification` / `testcase` に統一したい。
ブランド名も変えたい」（ユーザー指示）

---

## 9. 追記の決定事項

| 項目         | 現在                                  | 変更後                                               |
| ------------ | ------------------------------------- | ---------------------------------------------------- |
| ブランド名   | `SpecVault` / `TestVault`             | **`SpecificationVault`**                             |
| npm スコープ | `@specvault/*`                        | **`@specificationvault/*`**                          |
| workspace 名 | `specvault-workspace`                 | **`specificationvault-workspace`**                   |
| アプリ 1     | `apps/docs-vault`（pkg `specvault`）  | **`apps/specification-vault`**（pkg 同名）           |
| アプリ 2     | `apps/test-vault`（pkg `test-vault`） | **`apps/testcase-vault`**（pkg 同名）                |
| データ dir 1 | `apps/docs-vault/specs/`              | **`apps/specification-vault/specifications/`**       |
| データ dir 2 | `apps/test-vault/testcases/`          | **`apps/testcase-vault/testcases/`**（語はそのまま） |
| URL 1        | `/spec/:projectId/:fileId`            | **`/specification/:projectKey/:sequence`**           |
| URL 2        | `/test/...`（basename `/test`）       | **`/testcase/...`**（basename `/testcase`）          |
| ポート       | 5173 / 5174                           | **据え置き**（開発環境の記憶を壊さない）             |

**ポートを据え置く理由**: `dev-ports.md` の記憶・ブックマーク・クロスリンク origin が
すべて 5173/5174 前提。命名の一貫性とは無関係な変更なので混ぜない。

### 現在地（第 I 部の進捗）

| Phase                           | 状態    | 根拠                                                       |
| ------------------------------- | ------- | ---------------------------------------------------------- |
| 1. `packages/domain` 新設       | ✅ 完了 | `89688a2`                                                  |
| 2. `product` → `project`        | ✅ 完了 | `ab10742`                                                  |
| 3. `documentId` の明示付与      | ✅ 完了 | `8b6dd1c`。32 ファイルが `documentId` を持ち loader が検証 |
| 4. `specId` → `specificationId` | ✅ 完了 | `d21d4e4`（Phase 5 と統合）                                |
| 5. URL 体系の切り替え           | ✅ 完了 | `d21d4e4`                                                  |
| 6. 周辺追随                     | ✅ 完了 | 第 II 部 Phase 9 として実施                                |

**未完了 Phase 4〜6 は本追記に統合して再編した**（下記 10 節）。

> 上記は第 I 部の Phase 番号。再編後の進捗は 19 節を参照。

---

## 10. フェーズの再編 — なぜ順序を組み替えるか

素直に「Phase 4→5→6 を終わらせてから 7 以降」を行うと、**URL とドキュメントを 2 回書き換える**。

- Phase 5 で `/spec/TAMUSITE/1` に変えた直後、Phase 7 で `/specification/TAMUSITE/1` に再変更
- Phase 6 で全ドキュメントを新語彙に追随させた直後、Phase 9 のブランド改称で再度全書き換え

そこで **URL は最終形に一度で移行**し、**ドキュメント追随は語彙が全確定してから一度だけ**行う。

| 新 Phase | 内容                                                       | 統合元                     |
| -------- | ---------------------------------------------------------- | -------------------------- |
| **4**    | `specId` → `specificationId`                               | 旧 Phase 4 のまま          |
| **5**    | URL を**最終形**へ（`/specification` `/testcase`）         | 旧 Phase 5 + 7 の URL 部分 |
| **6**    | アプリ層の識別子から略語を排除（`Spec*`→`Specification*`） | 新規                       |
| **7**    | ディレクトリ・アプリ名のリネーム                           | 新規                       |
| **8**    | ブランド改称（`@specvault/*` → `@specificationvault/*`）   | 新規                       |
| **9**    | 周辺追随（スキル・スクリプト・ドキュメント・wiki）         | 旧 Phase 6                 |

各 Phase 終了時に `pnpm typecheck` と両アプリの実機確認を行い、**Phase 単位でコミットを分離**する。

---

## 11. Phase 4 — `specId` → `specificationId`（旧計画どおり）

第 I 部 5 節の Phase 4 をそのまま実施する。要点の再掲と実測の補足のみ:

- `apps/test-vault/src/schema.ts` の `TestCaseFile.specId?: string`
  → `specificationId?: DocumentId`
- `apps/test-vault/src/types.ts` の `TestCase.specId?: string` → 同上
- `apps/test-vault/src/loader.ts` の受け渡しを追随
- テストケース 15 ファイルの `specId` 値をパス由来 id から **documentId** へ変換
  （`apps/test-vault/testcases/okamu-agent/chat.ts` の壊れた `okamu-chat-001` をここで解消）
- `apps/test-vault/src/features/tests/TestCaseDetail.tsx:16-18` のクロスリンクを documentId 参照へ

**注意**: `specificationId` の値は「対応する SPECIFICATION の documentId」である。
テストケースとその仕様は **同一 project 内で番号が一致しない**（同一番号空間の連番のため）。
変換は「`specId` のパス由来 id → 対応する `specs/` ファイルの `documentId` を引く」で機械的に行う。
変換表を生成するワンショットスクリプトを scratchpad に作り、結果を目視確認してから適用する。

**検証**: 全 15 件の双方向リンクを実機で踏む。`AURORA-1` の not-found ケースも確認。

---

## 12. Phase 5 — URL を最終形へ

| アプリ            | 現在                               | 最終形                                          |
| ----------------- | ---------------------------------- | ----------------------------------------------- |
| docs-vault (5173) | `/spec/:projectId/:fileId/*`       | `/specification/:projectKey/:sequence/*`        |
| test-vault (5174) | basename `/test` + `/:project/:id` | basename `/testcase` + `/:projectKey/:sequence` |

- `apps/docs-vault/src/App.tsx:20` の `useMatch` パターンを変更
- **`id.slice(projectId.length + 1)` 4 箇所を削除**し `parseDocumentId` / `formatDocumentId` に一元化
  - `apps/docs-vault/src/App.tsx:85`
  - `apps/docs-vault/src/features/spec/SpecDetail.tsx:19`
  - `apps/test-vault/src/App.tsx:23`
  - `apps/test-vault/src/features/tests/TestCaseDetail.tsx:18`
- `apps/test-vault/src/main.tsx:9` の `basename="/test"` → `"/testcase"`
- パス由来の旧 `id` フィールド（`types.ts` に「Phase 5 で廃止予定」とコメント済み）を
  **`Spec` / `TestCase` 型から削除**し、React の `key` も `documentId` に統一する
- 解決不能な URL は既存方針どおり not-found を明示（別 project へフォールバックしない）

**検証**: deep link・戻る/進む・状態復元・クロスリンクを両アプリで確認。

---

## 13. Phase 6 — アプリ層の識別子から略語を排除

ドメイン層（`packages/domain`）は Phase 1 で既に `Specification` / `TestCase` / `Document` に
なっている。**略語が残っているのはアプリ層だけ**。

### 6-a. 型のドメイン統合（重複解消を兼ねる）

`apps/docs-vault/src/types.ts` の `Spec` は `@specificationvault/domain` の `Specification` と
**ほぼ同一定義の重複**（旧 `id` フィールドの有無だけが差分で、それは Phase 5 で消える）。
`SpecStatus` / `NodeType` / `Usecase` / `CodeRef` / `QueryParam` も同様。

→ **アプリ側 `types.ts` の重複型を削除し、domain から re-export する**。
これで `Spec` という略語型そのものが消える。`apps/test-vault/src/types.ts` の
`TestCase` / `QueryParam` / `Project` も同じ扱い。

> 補足: test-vault 固有の `ScenarioRun`（実行タブのライブ状態）は
> ドメインではなく UI 状態なので **アプリ側に残す**。

### 6-b. 識別子・ファイル名のリネーム

| 現在                                         | 変更後                                                       |
| -------------------------------------------- | ------------------------------------------------------------ |
| `src/features/spec/`                         | `src/features/specification/`                                |
| `SpecList.tsx` / `SpecDetail.tsx`            | `SpecificationList.tsx` / `SpecificationDetail.tsx`          |
| `src/features/tests/`                        | `src/features/testcase/`                                     |
| `SpecFile` / `SpecFileNode` …（`schema.ts`） | `SpecificationFile` / `SpecificationFileNode` …              |
| `SpecStatus` / `SpecSource`                  | domain の `SpecificationStatus` / `SpecificationSource` へ   |
| 変数 `specs` / `spec` / `initialSpecs`       | `specifications` / `specification` / `initialSpecifications` |
| `TEST_VAULT_ORIGIN` / `DOCS_VAULT_ORIGIN`    | `TESTCASE_VAULT_ORIGIN` / `SPECIFICATION_VAULT_ORIGIN`       |
| `DOCS_TOUR_KEY` / `docsTourSteps`            | `SPECIFICATION_TOUR_KEY` / `specificationTourSteps`          |
| localStorage `docs-vault:*`                  | `specification-vault:*`（test 側は `testcase-vault:*`）      |
| `scripts/check-spec-drift.mjs`               | `scripts/check-specification-drift.mjs`（Phase 9 で実施可）  |

> ⚠️ **localStorage キーの改名でユーザー設定（選択中プロジェクト・フロー向き）が
> 1 回だけリセットされる。** 移行コードは書かない（個人ツールであり、失うのは
> 再選択 1 回分のため）。この判断を Phase 6 のコミットメッセージに明記する。

**検証**: `pnpm typecheck` が通り、両アプリが起動し、`grep -rn "\bSpec\b" apps/*/src` が
0 件になること。

---

## 14. Phase 7 — ディレクトリ・アプリ名のリネーム

```
apps/docs-vault/            → apps/specification-vault/
apps/docs-vault/specs/      → apps/specification-vault/specifications/
apps/test-vault/            → apps/testcase-vault/
apps/test-vault/testcases/  → apps/testcase-vault/testcases/   （語はそのまま移動のみ）
```

### 追随が必要な箇所（実測）

| 箇所                                            | 内容                                                                     |
| ----------------------------------------------- | ------------------------------------------------------------------------ |
| **`.gitignore`**                                | `apps/docs-vault/specs/*` / `!.../aurora` / `apps/test-vault/testcases/` |
| `apps/*/src/loader.ts` の `import.meta.glob`    | `"../specs/*/project.ts"` 等 4 箇所。**静的文字列必須**（変数不可）      |
| `apps/*/package.json` の `name`                 | `specvault` → `specification-vault`、`test-vault` → `testcase-vault`     |
| root `package.json` の `--filter` 8 箇所        | `--filter specvault` → `--filter specification-vault` 等                 |
| `apps/*/tsconfig.json` の `references` 相対パス | 深さは変わらないため `../../packages/*` のまま（要確認のみ）             |
| `pnpm-workspace.yaml`                           | `apps/*` のままで追随不要                                                |
| `apps/*/index.html` の `<title>`                | Phase 8 のブランド名に合わせて設定                                       |

### 🔴 最重要リスク — `.gitignore` の追随漏れ

`apps/docs-vault/specs/*`（`aurora` 除く）と `apps/test-vault/testcases/` は
**git 管理外の個人仕様書 30 ファイル**。ディレクトリを移動した瞬間、
`.gitignore` のパスが実体を指さなくなり、**30 ファイルが untracked として
突然コミット候補に現れる**（＝非公開のはずの内容を誤って push しうる）。

**手順を固定する**:

1. 移動 **前** に `apps/specification-vault/specifications/*` などの新パターンを
   `.gitignore` へ **追記**（旧パターンは残したまま）
2. `git status --porcelain` が clean であることを確認
3. ディレクトリを移動（**untracked ファイルは `git mv` できないため `mv` を使う**。
   追跡済みの `specs/aurora/` のみ `git mv`）
4. `git status --porcelain` を再確認し、**個人仕様書が 1 件も現れないこと**を検証
5. 旧パターンを `.gitignore` から削除

移動前に `apps/*/specs` `apps/*/testcases` を scratchpad へ丸ごとコピーしてバックアップする
（第 I 部 7 節と同じ方針。`.backup/` は既に `.gitignore` 済み）。

**検証**: `git status` に個人ファイルが出ない・`pnpm install` 後に両アプリが起動する。

---

## 15. Phase 8 — ブランド改称

```
@specvault/domain         → @specificationvault/domain
@specvault/design-system  → @specificationvault/design-system
@specvault/onboarding     → @specificationvault/onboarding
specvault-workspace       → specificationvault-workspace
SpecVault / TestVault     → SpecificationVault
```

### 追随箇所

| 箇所                                | 内容                                                               |
| ----------------------------------- | ------------------------------------------------------------------ |
| `packages/*/package.json` の `name` | 3 件                                                               |
| `apps/*/package.json` の依存宣言    | `"@specvault/design-system": "workspace:*"` × 6                    |
| 全 `import` 文                      | 79 箇所（`packages/domain` 内の相対 import は影響なし）            |
| `apps/*/src/styles.css`             | `@import "@specvault/design-system/theme.css";`                    |
| `apps/*/tailwind.config.ts`         | `import preset from "@specvault/design-system/preset";`            |
| `apps/*/src/constants.ts`           | `@specvault/design-system/semantic`                                |
| `apps/*/index.html` の `<title>`    | `SpecVault` / `TestVault` → `SpecificationVault`（アプリ名で区別） |
| `packages/*/README`・JSDoc          | `@specvault/domain — …` のヘッダーコメント等                       |

**手順**: package 名を変更したら **`pnpm install` を必ず実行**して workspace リンクを
張り直す（改名は `node_modules/.pnpm` のシンボリックリンクを無効化するため、
これを忘れると解決不能な import エラーになる）。

**検証**: `pnpm install && pnpm typecheck && pnpm build` が通り、両アプリが起動して
デザイントークンが正しく当たっていること（CSS import の追随漏れは**画面が素の HTML に
なる**ので目視で即わかる）。

---

## 16. Phase 9 — 周辺追随

語彙がすべて確定してから **一度だけ** 実施する。

| 対象                                                                | 内容                                                     |
| ------------------------------------------------------------------- | -------------------------------------------------------- |
| `.claude/skills/extract-spec/`                                      | → `extract-specification/`。引数・生成ロジック・SKILL.md |
| `.claude/skills/extract-testcases/`                                 | 出力先パス・語彙                                         |
| `.claude/skills/verify-spec/`                                       | → `verify-specification/`                                |
| `.claude/skills/HOWTO-spec-extraction.md`                           | → `HOWTO-specification-extraction.md`。パス記述          |
| `.claude/skills/discover-screens/`                                  | 出力先パスの記述                                         |
| `.claude/agents/senior-pdm-spec-designer.md`                        | → `senior-pdm-specification-designer.md`                 |
| `.claude/agents/specvault-design-partner.md`                        | → `specificationvault-design-partner.md`                 |
| `scripts/check-spec-drift.mjs`                                      | → `check-specification-drift.mjs`。パス・語彙            |
| `scripts/assign-document-ids.mjs`                                   | glob パス（`specs/` → `specifications/`）                |
| `CLAUDE.md`                                                         | 全面改訂（後述）                                         |
| `AGENTS.md` / `README.md`                                           | ブランド名・パス                                         |
| `apps/*/DESIGN.md` / `UX-DESIGN.md` / `docs/*`                      | ブランド名・パス・語彙                                   |
| `docs/design-system-migration.md` / `code-spec-integration-plan.md` | 同上                                                     |
| **projects-wiki**                                                   | `index.md` / `decisions.md` に本決定を記録               |

### `CLAUDE.md` の扱い

現在の `CLAUDE.md` は **Artifact 版（単一 `spec-manager.jsx`・`PRODUCTS[id].tokens`）前提の
記述が大量に残っており**、自ら「本文は古い」と警告している状態。ブランド改称のついでに
機械置換するのは無意味なので、**Phase 9 で全面的に書き直す**。

- 削除: 「起動手順（zip を受け取ったとき）」「分割生成ルール」「1 ファイル完結を維持する」
  「スタイルはすべてインライン」「外部ライブラリを追加しない」（lucide-react を既に使用）
- 維持・更新: デザインシステム SSoT、ドメイン語彙（第 I 部の成果）、localStorage 方針、
  やってはいけないこと、未実装・将来検討事項

### `.claude/agent-memory/`

`.gitignore` 済み（`decisions.md` 2026-07-03）だが、`project-specvault-arch.md` など
**旧ブランド名のファイルがローカルに残る**。git 管理外なので追随は任意。
内容が古くなる方が問題なので、**リネームせず削除**してエージェントに再蓄積させる。

---

## 17. 追記分のリスクと対策

| リスク                                                                                  | 対策                                                                                       |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 🔴 **ディレクトリ移動で `.gitignore` が外れ、非公開の個人仕様書 30 件が追跡候補になる** | 14 節の 5 手順を厳守。移動前に新パターンを追記し、移動後に `git status --porcelain` を検証 |
| untracked ファイルは `git mv` できず、git で巻き戻せない                                | 移動前に `.backup/` へ丸ごとコピー（`.gitignore` 済み）                                    |
| package 改名後に pnpm リンクが切れ、import が全滅する                                   | Phase 8 で `pnpm install` を必ず実行。`pnpm build` まで通して確認                          |
| `import.meta.glob` はビルド時静的解析のため、パス誤りが**実行時の空配列**になる         | `assertUniqueDocumentIds` が空配列を素通りしないか確認。ロード件数 32 を明示的に検証       |
| CSS / tailwind preset の import 追随漏れ                                                | 画面が素の HTML になるため目視で即判明。両アプリを必ず起動確認                             |
| localStorage キー改名でユーザー設定がリセットされる                                     | **許容**（再選択 1 回分）。移行コードは書かない。コミットメッセージに明記                  |
| ブックマーク済み URL が全て変わる                                                       | 個人利用ツールのため許容（第 I 部と同方針）                                                |
| 1,000 箇所超の一括置換による取りこぼし                                                  | Phase を「純粋リネーム」単位で分離し、各 Phase で `pnpm typecheck` を通す                  |
| 単純な文字列置換が**関係ない語まで壊す**（`spec` は `respect` 等に含まれる）            | 単語境界付き（`\bspec\b`）で置換し、置換前に必ず件数を目視。`.md` の散文も個別確認         |

---

## 18. 追記分の完了条件

- [ ] `grep -rn "@specvault" apps packages scripts docs .claude *.json *.md` が 0 件
- [ ] `grep -rniE "\b(spec|docs|test)-vault\b" .` が 0 件（新名のみ残る）
- [ ] `grep -rn "\bSpec\b\|\bspecs\b" apps/*/src` が 0 件（`Specification` に統一済み）
- [ ] `specId` が 0 件、`specificationId` 経由で全クロスリンクが動作する
- [ ] `id.slice(` による長さベース抽出が 0 件
- [ ] URL が `/specification/TAMUSITE/1` / `/testcase/TAMUSITE/16` で動作する
- [ ] `git status --porcelain` に個人仕様書 30 件が現れない
- [ ] `pnpm install && pnpm typecheck && pnpm build && pnpm test` が通る
- [ ] 両アプリが 5173 / 5174 で起動し、デザイン・オンボーディング・クロスリンクが動く
- [ ] `CLAUDE.md` から Artifact 版前提の記述が消えている
- [ ] projects-wiki の `decisions.md` に本決定が記録されている

---

## 19. 実施結果（2026-07-31）

ブランチ `refactor/naming-and-brand`。

| Phase | 内容                              | コミット   |
| ----- | --------------------------------- | ---------- |
| —     | 計画書 第 II 部 追記              | `5f85f31`  |
| 4+5   | `specId` 廃止・URL 最終形へ       | `d21d4e4`  |
| 6-a   | ドメイン型を domain へ集約（WIP） | `954c2aa`  |
| 6-b   | アプリ層の識別子から略語を排除    | `83a9a0f`  |
| 7     | ディレクトリ・アプリ名のリネーム  | `9e24945`  |
| 8     | ブランド改称                      | `04d728b`  |
| 9     | 周辺追随（skills・scripts・docs） | 本コミット |

### 計画から変えた点

1. **Phase 4 と 5 を 1 コミットに統合した。** `specificationId` の値は documentId
   （`TAMUSITE-1`）であり旧 URL 形式では表現できないため、分けるとどちらかの
   コミットでアプリが壊れる。

2. **specification → testcase のクロスリンクを「問い合わせ」方式に変えた。**
   両者は同一番号空間の連番を共有するので番号が一致せず（`TAMUSITE-1` の仕様に対し
   テストは `TAMUSITE-15`）、specification-vault は相手の documentId を知り得ない。
   `/testcase/by-specification/:documentId` へ問い合わせ、解決を testcase-vault に委ねる。

3. **`updatedAt` を `DocumentBase` から各具体型へ移した。** Specification は必須
   （一覧の並び順に使う）、TestCase は任意（`okamu-agent/chat.ts` が持たない）。
   要求水準が型ごとに違うなら共通基底に置くこと自体が誤りだった。

4. **画面上のブランド表記は「Specifications」「Testcases」にした。**
   ブランド名 SpecificationVault はリポジトリ・package 側が持ち、画面は扱う
   ドキュメント種別を直接示す（旧 SpecVault / TestVault の 2 ブランド構成をやめた）。

### 途中で見つかった既存の不具合

- **`vite.config.ts` の lint override が旧パス（`apps/docs-vault/**`）を指したままだった。**
  Phase 7 のディレクトリ移動で気づいた。React 用ルールが両アプリに適用されていなかった。
- **スキル 4 件が Phase 2・3 に未追随だった。** `product` 語彙のままで、かつ
  `documentId` の採番手順が無かった。そのまま `/extract-specification` を実行すると
  `documentId` の無いファイルが生成され、`assertUniqueDocumentIds` がロード時に
  throw してアプリが起動しなくなる状態だった。Phase 9 で採番手順を追加して解消。
- **データファイル 17 件は `tsc -b` の `include: ["src"]` の外**にあり、型チェックが
  `SpecificationFile` への import 切れを見逃した（lint が検出）。

### 意図的に残したもの

- `loader.ts` の「壊れても気づけなかった過去（`specId: "okamu-chat-001"`）」というコメント
  — assertion が存在する理由の記録
- `documentId.ts` / `CLAUDE.md` の `id.slice(projectId.length + 1)` への言及
  — アンチパターンとして明示するため
- `verify-specification` の説明文にある「Specを検証して」— ユーザーが実際に打つトリガー語句
- `old_specification-manager.jsx` と `chat-history.md` — 履歴資料
