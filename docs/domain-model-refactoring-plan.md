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

- **UI への documentId 表示**（バッジ等）— 価値はあるが別デザイン判断が必要
- **ディレクトリ名 `specs/` `testcases/` のリネーム** — `documents/` 等への統合は
  `.gitignore` パターンと import.meta.glob に波及するため段階を分ける
- **アプリ名 `docs-vault` / `test-vault` と package 名のリネーム** — 開発ポート・
  クロスリンク origin 定数・wiki 記録に広く波及するため別途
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
