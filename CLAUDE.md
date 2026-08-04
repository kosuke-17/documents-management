# CLAUDE.md — SpecificationVault 開発ガイド

Claude が SpecificationVault を開発・改修する際に最初に読むガイド。

---

## 1. プロジェクト概要

**SpecificationVault** は、コードベースから起こした**仕様書**と、そこから導出した
**テストケース**を、同じデザインシステム上で閲覧・管理するツール。
pnpm workspace の monorepo で、2 つの Vite アプリと 3 つの共有 package からなる。

| パス                       | 役割                                                      | ポート |
| -------------------------- | --------------------------------------------------------- | ------ |
| `apps/specification-vault` | 仕様書ビューア。Markdown / フロー図 / FirstView           | 5173   |
| `apps/testcase-vault`      | テストケース管理。Gherkin 編集・実行シミュレーション      | 5174   |
| `packages/domain`          | **ドメインモデルの SSoT**（`@specificationvault/domain`） | —      |
| `packages/design-system`   | **デザイントークンの SSoT**                               | —      |
| `packages/onboarding`      | 依存ゼロのスポットライト型ツアー                          | —      |

```bash
pnpm dev                  # 両アプリ同時起動
pnpm dev:specification    # 5173 のみ
pnpm dev:testcase         # 5174 のみ
pnpm typecheck            # tsc -b（両アプリ）
pnpm check / check:fix    # oxlint + oxfmt（vite-plus）
pnpm test                 # domain の単体テスト
pnpm build                # verify:ids → 両アプリ build
```

---

## 2. ⚠️ ドメイン語彙は `packages/domain` が SSoT

**`spec` / `test` / `docs` はアプリの名前であってドメインの名前ではない。**
ドメイン語彙としては次を使い、**略語を新たに持ち込まない**。

| 語             | 意味                                                         |
| -------------- | ------------------------------------------------------------ |
| `Project`      | ドキュメントをまとめる最上位のグルーピング                   |
| `Document`     | コアの抽象（`Specification \| TestCase` の判別可能ユニオン） |
| `DocumentType` | `"SPECIFICATION"` \| `"TESTCASE"`                            |
| `documentId`   | `<PROJECT_KEY>-<連番>` 形式の一意識別子（例 `TAMUSITE-1`）   |

型はすべて `@specificationvault/domain` から import する。
**アプリ側 `src/types.ts` でドメイン型を再定義しない**（再エクスポートのみ）。

### documentId

```
TAMUSITE-1
└──┬───┘ └┬┘
   │       └─ project 内の連番（1 始まり）
   └───────── project キー（projectId の大文字化。project.ts の `key` で上書き可）
```

- **パースは「最後のハイフンで分割」**（`parseDocumentId`）。`OKAMU-AGENT-1` のような
  ハイフン含みキーでも安全。**長さベースの `slice` を書かない。**
- 採番スコープは **project 単位**で、SPECIFICATION と TESTCASE は**同一番号空間を共有する**。
  そのため仕様とテストの番号は一致しない（`TAMUSITE-1` の仕様に対しテストは `TAMUSITE-15`）。
- 新規作成時は `node scripts/assign-document-ids.mjs --next <projectId>` で採番する。
- `assertUniqueDocumentIds` がロード時に走る。**欠落・重複・形式不正はアプリが起動しない。**

### URL

| アプリ              | ルート                                                     |
| ------------------- | ---------------------------------------------------------- |
| specification-vault | `/specification/:projectKey/:sequence`（`/flow` サブタブ） |
| testcase-vault      | `/:projectKey/:sequence`（basename `/testcase`）           |

2 セグメントを連結したものが documentId そのもの。変換は連結と最終ハイフン分割だけ。

**クロスリンク**: testcase → specification は `specificationId`（相手の documentId）から
直接 URL を組み立てる。specification → testcase は番号が一致しないうえ相手のデータを
持たないため、`/testcase/by-specification/:documentId` へ**問い合わせ**、解決は
testcase-vault 側に委ねる（解決後は正準 URL へ `replace`）。

---

## 3. ⚠️ デザインシステムは `packages/design-system` が SSoT

- **プロジェクトごとに別テーマを当てる仕組みは無い。** `project.ts` は
  `id` / `name` / `description` / `icon` / `key?` / `repo?` のみを持つ（`tokens` は持たない）。
- 両アプリは同じ package を参照し、**同一のライトグラス調**で描画される。
- 参照経路は **Tailwind の `app-*` クラス**（例 `bg-app-card`・`text-app-muted`）か
  **CSS 変数**（例 `var(--accent)`、SVG の `fill` 等）。**生のカラーコード直書きは禁止。**
- 意味の固定色（ステータス・Gherkin キーワード等）は
  `@specificationvault/design-system/semantic` から取る
  （`specificationStatusColor` / `stepStatusColor` / `runStatusColor` /
  `scenarioStatusColor` / `gherkinKeywordColor` / `inkColor`）。
- 値を変えるときは `packages/design-system/src/tokens.ts` と `theme.css` の `:root` を
  **同じ値で**編集する。アプリ側コンポーネントは変更不要。

詳細は `apps/specification-vault/DESIGN.md`、移行記録は `docs/design-system-migration.md`。

---

## 4. コーディングルール

1. **トークンの直書き禁止**

   ```jsx
   // NG
   <div style={{ color: "#A78BFA" }}>
   // OK（Tailwind の app-* クラス）
   <div className="text-app-accent-text">
   // OK（CSS 変数。SVG の fill 等）
   <text fill="var(--accent-text)">
   ```

2. **テンプレートリテラル内にバックティックを書かない**
   コードブロック（` ``` `）を含む文字列データは配列 `.join("\n")` 形式で書く。

   ```javascript
   // NG（パースエラーになる）
   content: `## コード例\n\`\`\`bash\necho hello\n\`\`\``;
   // OK
   content: ["## コード例", "\`\`\`bash", "echo hello", "\`\`\`"].join("\n");
   ```

3. **フロー図と Markdown は自前実装を維持する**
   フロー図は SVG 自前描画、Markdown は自前パーサー。この 2 つに外部ライブラリを足さない。
   （アイコンは `lucide-react`、ルーティングは `react-router-dom` を使っている。
   「依存ゼロ」は現行の方針ではない。）

4. **ドメイン型をアプリ側で再定義しない**
   `@specificationvault/domain` から import または再エクスポートする。

5. **ステートをコンポーネント外のグローバル変数に持たない**

6. **`localStorage` は使ってよい**
   ユーザー設定の永続化には `apps/specification-vault/src/hooks/usePersistedState.ts` を使う。
   `useState` と同じ使い勝手で、read/write を try/catch で握りつぶすためストレージ不可環境でも動く。
   キーは `specification-vault:<name>` / `testcase-vault:<name>` の名前空間で付ける。

---

## 5. よくある修正パターン

### 新しいプロジェクトを追加する

`apps/specification-vault/specifications/<id>/project.ts` を置き、同じディレクトリに
Specification ファイルを追加すれば `import.meta.glob` が自動ロードする。
`ProjectId` は `string` 型なので型定義への追記は不要。
`documentId` は `node scripts/assign-document-ids.mjs --next <id>` で採番する。

### 新しいノードタイプを追加する

1. `packages/domain/src/specification.ts` の `FlowNodeType` に追加
2. `apps/specification-vault/src/constants.ts` の `nodeTypes` にエントリ追加
3. `FlowCanvas` の描画部分に形状追加（必要な場合）

### Markdown に新しい要素を対応させる

`MarkdownView.tsx` のパーサーの `while` ループ内に条件分岐を追加する。

### 仕様とコードの乖離を検知する

```bash
node scripts/check-specification-drift.mjs
```

`project.repo` を基準に `codeRefs` の鮮度（`source.commit`）を照合する。
仕様の内容そのものを直すのは `/verify-specification` スキルの役割。

---

## 6. やってはいけないこと

| 禁止事項                                                      | 理由                                               |
| ------------------------------------------------------------- | -------------------------------------------------- |
| `documentId` を手で採番する                                   | 重複するとロード時に throw する                    |
| 長さベースの id 抽出（`id.slice(projectId.length + 1)`）      | ハイフン含みキーで壊れる。`parseDocumentId` を使う |
| 仕様とテストの番号が一致する前提を置く                        | 同一番号空間の連番なので一致しない                 |
| `accentSoft` を独自計算で上書きする                           | `accent + "22"` の規則が崩れる                     |
| フロー図にループエッジを追加する                              | DAG 前提のレイアウト計算が破綻する                 |
| `NODE_W` / `NODE_H` / `COL_GAP` / `ROW_GAP` を動的に変える UI | キャンバスサイズ計算が複雑になる                   |
| AI 自動生成フロー機能を実装する                               | ユーザーが明示的に「使わない」と決定済み           |
| ドメイン語彙に新しい略語を持ち込む                            | 2026-07-31 に全廃した                              |

---

## 7. 未実装・将来検討事項

設計上の議論で挙がったが**意図的に未実装**。ユーザーの要望なく実装しないこと。

- ドラッグ&ドロップでのノード移動
- ノードのループ・後戻りエッジ
- AI 自然言語 → フロー自動生成
- Mermaid インポート
- フローと Gherkin の自動連携
- ファイルシステムへの書き出し・読み込み（ローカルファイル連携）
- UI への documentId 表示（バッジ等）

---

## 8. デバッグ Tips

**アプリが起動せず documentId のエラーが出る**
→ 追加したファイルに `documentId` が無いか、既存と重複している。
`node scripts/assign-document-ids.mjs --verify` で全件検査する。

**クロスリンクが not-found になる**
→ TestCase の `specificationId` が対応する Specification の `documentId` と
一致しているか確認する（ファイル名の一致では紐付かない）。

**画面が素の HTML になる**
→ `styles.css` の `@import "@specificationvault/design-system/theme.css"` か
tailwind preset の解決に失敗している。package 改名後は `pnpm install` が必要。

**フロー図のノードが重なる**
→ 同じ `x, y` を持つノードがないか確認する（`x` は列番号、`y` は行番号。ともに 0 始まり）。

---

## 9. サブエージェント（6 役）

`.claude/agents/` に 6 つの役割エージェントを置いている。**責務の重なりを作らないことが
この構成の要点**で、書き込み権限は領域ごとに 1 人に固定している。

| Agent       | 役割               | 唯一のオーナーである領域                                 |
| ----------- | ------------------ | -------------------------------------------------------- |
| `kuranushi` | PdM（蔵主）        | `docs/features/<機能名>/spec.md` / `apps/*/UX-DESIGN.md` |
| `shitsurae` | デザイナー（設え） | `packages/design-system/**` / `apps/*/DESIGN.md`         |
| `fushin`    | FE 実装（普請）    | `apps/*/src/**`                                          |
| `ishizue`   | 基盤（礎）         | `packages/domain/**` / `scripts/**`                      |
| `utsushi`   | 仕様データ（写）   | `apps/*/specifications/**` / `apps/*/testcases/**`       |
| `kenbun`    | QA（検分）         | **書き込み権限なし**（Read / Glob / Grep / Bash のみ）   |

運用ルール:

- **`packages/domain` が唯一の結合点。** 型を変えられるのは `ishizue` だけで、変更は
  実装より先に契約側（domain）へ入れる。`fushin` と `utsushi` は消費する側
- **maker ≠ checker。** 完了報告の裏取りは `kenbun` が機械的に行い、`kenbun` は直さない
- 各エージェントはコミットしない。判断が割れる論点は「選択肢＋推奨＋理由」で親に返す
- 担当外の領域は読み取り専用。変更が必要ならオーナーのエージェントへ差し戻す

---

## 10. 関連ドキュメント

| パス                                          | 内容                                       |
| --------------------------------------------- | ------------------------------------------ |
| `docs/domain-model-refactoring-plan.md`       | ドメイン語彙・略語全廃・ブランド改称の計画 |
| `docs/code-specification-integration-plan.md` | コードと仕様の連携ロードマップ             |
| `docs/design-system-migration.md`             | デザインシステム移行記録                   |
| `apps/specification-vault/DESIGN.md`          | デザイントークン・コンポーネント仕様       |
| `apps/*/UX-DESIGN.md`                         | 各アプリの体験設計                         |
| `.claude/skills/README.md`                    | スキルの全体像とサブエージェントとの対応   |
