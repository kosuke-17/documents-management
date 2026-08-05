# DESIGN.md — SpecificationVault デザイン仕様書

## 0. 単一デザインシステム（最重要）

SpecificationVault のデザイントークンは **root の共有ワークスペース package
`@specificationvault/design-system` が唯一の正（Single Source of Truth）** である。

- **プロダクトごとに別テーマを当てる仕組みは廃止された。** 旧来の
  `ProductTokens` / `product.tokens` / `themeStyle()` は存在しない。
- specification-vault・testcase-vault は同じ package を参照し、**同一のライトグラス調**で描画される。
- 値を変えたいときは `packages/design-system/` を編集する。アプリ側のコンポーネントは
  トークンのキー（CSS 変数 / Tailwind `app-*` クラス）だけを参照し、具体的な値を持たない。

```
packages/design-system/
  src/tokens.ts    … DesignTokens 型 + 実値（ライトグラス）         ← 値の正
  src/theme.css    … :root 変数 + フォント + body 背景 + .glass 等   ← 実行時の正
  src/preset.ts    … Tailwind preset（app.* → var(--*)）
  src/semantic.ts  … 意味の固定色（status / Gherkin keyword）
  src/index.ts     … barrel（tokens / semantic / cx）
```

> `tokens.ts` と `theme.css` の `:root` は同じ値を二重に持つ（TS から参照する用と
> 実行時 CSS 用）。**片方を変えたら必ずもう片方も合わせること。**

---

## 1. デザイン原則

SpecificationVaultは「**仕事の道具**」である。毎日使う開発者・PMが、素早く・正確に仕様書へたどり着けることを最優先とする。

| 原則                 | 意味                                                                            |
| -------------------- | ------------------------------------------------------------------------------- |
| **Speed first**      | 装飾より操作速度。不要なアニメーション・インタラクションは入れない              |
| **One system**       | 全プロダクト・全アプリで単一のデザインシステムを共有する（テーマ分岐をしない）  |
| **Readable density** | 情報を詰め込みすぎず、かつスクロール量も最小に。適切な情報密度を保つ            |
| **Token-driven**     | 色・フォント・角丸はすべてトークン（CSS 変数 / `app-*` クラス）経由。直書き禁止 |

---

## 2. デザイントークン体系

### 2-1. 値の流れ

値は次の 4 段で配線される。アプリ側はキー名だけを参照する。

```
tokens.ts（実値）
  └─ theme.css :root が --bg / --accent … を定義
       └─ preset.ts が app.bg = var(--bg) … を Tailwind に登録
            └─ コンポーネントが bg-app-bg / text-app-accent / var(--bg) を参照
```

プロダクトを切り替えても CSS 変数は差し替わらない（テーマは 1 つだけ）。

### 2-2. トークン一覧（canonical = ライトグラス）

| トークンキー  | CSS 変数         | 値                               | 用途                                          |
| ------------- | ---------------- | -------------------------------- | --------------------------------------------- |
| `bg`          | `--bg`           | `#E9ECF1`                        | ページ最背面の基調色（body はグラデーション） |
| `bgSurface`   | `--bg-surface`   | `rgba(255,255,255,0.72)`         | サイドバー・ヘッダー等の浮き面（glass）       |
| `bgCard`      | `--bg-card`      | `rgba(255,255,255,0.5)`          | カード・パネル背景（glass-card）              |
| `border`      | `--border`       | `rgba(20,20,35,0.10)`            | 区切り線・枠線（ヘアライン）                  |
| `accent`      | `--accent`       | `#2A2A33`                        | アクセント（モノクロのインク）                |
| `accentSoft`  | `--accent-soft`  | `rgba(20,20,35,0.08)`            | 選択・hover の淡い背景                        |
| `accentText`  | `--accent-text`  | `#1A1A22`                        | アクセントのテキスト色                        |
| `text`        | `--text`         | `#1A1A22`                        | 主要テキスト                                  |
| `textMuted`   | `--text-muted`   | `#52525E`                        | 補助テキスト・ラベル                          |
| `textDim`     | `--text-dim`     | `#71717A`                        | 最も存在感を抑えたテキスト（日付・ID）        |
| `tagBg`       | `--tag-bg`       | `rgba(20,20,35,0.06)`            | タグ・バッジ背景                              |
| `tagText`     | `--tag-text`     | `#3A3A44`                        | タグ・バッジテキスト                          |
| `nodeStart`   | `--node-start`   | `#2A2A33`                        | フロー図：開始ノード                          |
| `nodeEnd`     | `--node-end`     | `#16A34A`                        | フロー図：ゴールノード                        |
| `nodeError`   | `--node-error`   | `#DC2626`                        | フロー図：エラーノード                        |
| `radius`      | `--radius`       | `14px`                           | 大きな要素の角丸                              |
| `radiusSm`    | `--radius-sm`    | `8px`                            | ボタン・インプット等の角丸                    |
| `fontDisplay` | `--font-display` | `"Inter", sans-serif`            | 見出し・本文・UI ラベル                       |
| `fontMono`    | `--font-mono`    | `"JetBrains Mono", monospace`    | コード・メタ情報（ID・日付・タグ）            |
| `shadow`      | `--shadow`       | `0 4px 24px rgba(20,20,35,0.08)` | 浮遊要素の box-shadow                         |

### 2-3. 意味の固定色（テーマ非依存）

`semantic.ts` に集約。テーマに追従させず「記号」として一定に保つ。

- Specification ステータス：`approved #16A34A` / `review #D97706` / `draft #94A3B8`
- テスト実行ステータス（testcase-vault）：`pass` / `fail` / `partial` / `pending` / `running` ほか
- Gherkin キーワード（testcase-vault の実行ビュー）：`Given #2F8F5B` / `When #3B6FA8` / `Then #8A6D2E` …

> specification-vault の Markdown 内 Gherkin ブロックは、別途**専用のダークコードパネル**
> （背景 `#0F0D1A` ほか）で描画する。これは仕様書ツールとしての可読性を優先した
> 意図的な固定スタイルで、ライトグラスのテーマには追従しない。

### 2-4. ライトグラス（glass utility）

`theme.css` に共有ユーティリティを定義。半透明面 + `backdrop-filter` で背面の
body グラデーションを透かす。

| クラス        | 用途                                      | 効果                                          |
| ------------- | ----------------------------------------- | --------------------------------------------- |
| `.glass`      | 構造パネル（サイドバー/ヘッダー/詳細）    | `bg: var(--bg-surface)` + blur(16px) saturate |
| `.glass-card` | 浮遊カード（検索ボックス/モバイルカード） | `bg: var(--bg-card)` + blur(10px) + shadow    |

全画面コンテナは `bg-transparent` にして body グラデーションを見せる。

---

## 3. タイポグラフィ

### スケール

| 用途                 | サイズ        | ウェイト | フォント    |
| -------------------- | ------------- | -------- | ----------- |
| ページタイトル・H1   | 1.35rem       | 600      | fontDisplay |
| セクション見出し・H2 | 0.95rem       | 600      | fontDisplay |
| カードタイトル       | 0.83〜0.9rem  | 600      | fontDisplay |
| 本文                 | 0.83rem       | 400      | fontDisplay |
| 補助テキスト         | 0.68〜0.72rem | 400      | fontDisplay |
| メタ情報（ID・日付） | 0.6〜0.65rem  | 400      | fontMono    |
| タグ・バッジ         | 0.6〜0.68rem  | 400      | fontMono    |
| コード・Gherkin      | 0.76〜0.78rem | 400      | fontMono    |

### ルール

- UI上の数値・ID・日付・タグは **fontMono**（`font-mono`）で表示する
- 見出しと本文の行間は `lineHeight: 1.3〜1.7` の範囲で調整

---

## 4. コンポーネント仕様

### 4-1. サイドバー（プロダクトナビ）

- 開閉式：開 `w-56` / 閉 `w-14`（`transition-[width]`）。`.glass` を適用
- プロダクトは `<select>` で切替（テーマは変わらず、表示する Specification のグルーピングのみ）
- フッター：Tokens トグル（`TokensView` を表示）

### 4-2. 仕様書カード

- 背景：通常はリスト項目（hover で `bg-app-card`）、モバイルカードは `.glass-card`
- 選択時：`bg-app-accent-soft` + `border-app-accent` 系 + `shadow-active`
- ステータスドット：円。色は `semantic.ts` の Specification ステータス色
- タグ：pill 型（`rounded-full`）、`bg-app-tag` / `text-app-tag-text`

### 4-3. フロー図ノード

| タイプ      | 形状                  | 補足                 |
| ----------- | --------------------- | -------------------- |
| start / end | 大きな角丸（rx: 28）  | 丸みで「境界」を表現 |
| screen      | 角丸矩形（rx: 8）     | 標準的な画面         |
| decision    | ひし形（SVG polygon） | 分岐の視覚的区別     |
| error       | 角丸矩形（rx: 8）     | 色でエラーを表現     |

サイズ：`NODE_W=140` / `NODE_H=56` / `COL_GAP=82` / `ROW_GAP=78` / `PAD=42`

色は SVG 内で CSS 変数を直接参照する（例：`fill="var(--node-start)"`、
`color-mix(in srgb, var(--node-end) 22%, transparent)`）。エッジはベジェ曲線、
矢印は SVG `<marker>`。選択ノード接続時は `var(--accent)` でハイライト。

### 4-4. Gherkin ブロック（specification-vault Markdown）

テーマ非依存の固定スタイル（2-3 参照）。

```
背景:       #0F0D1A     ボーダー: #3B2F6A
ヘッダー背景: #1E1B2E    バッジ: #7C3AED33 / #7C3AED66 / #C4B5FD
```

キーワード色（固定）：`Feature: #E879F9` / `Scenario(系) #38BDF8` /
`Given|When|Then|And|But #4ADE80` / `@tag #FB923C` / `# コメント #6B7280` /
`| テーブル #94A3B8`

---

## 5. レイアウトシステム

### PC（768px以上）：サイドバー + メイン

```
┌──────────┬───────────────────────────────┐
│サイドバー │  メイン                        │
│ w-56/w-14│  FirstView / SpecificationDetail /      │
│ (glass)  │  TokensView                    │
└──────────┴───────────────────────────────┘
```

### スマホ（768px未満）：スタック型ナビゲーション

- `useIsMobile()` で `window.innerWidth < 768` を検知、リサイズ追従
- トップバー（`.glass`）＋ list / detail を 1 画面ずつ表示

---

## 6. アニメーション・トランジション

| 対象                  | プロパティ | 値      | 備考   |
| --------------------- | ---------- | ------- | ------ |
| サイドバー幅          | transition | 0.2s    | 開閉時 |
| ページ背景・文字色    | transition | 0.3s    | 全般   |
| ボタン・カードのhover | transition | 〜0.12s | 全般   |

**禁止事項：** 読み取りを妨げるアニメーション / 500ms を超える遷移 / 過度なバウンス

---

## 7. プロダクト追加・デザイン変更の手順

### プロダクトを追加する（= Specification のグルーピングを増やすだけ）

`specs/<id>/product.ts` を置く。**`tokens` は持たない**（id / name / description /
icon のみ）。`specs/<id>/*.ts` に Specification を追加すれば `import.meta.glob` が自動ロードする。
`types.ts` の `ProductId` に id を追記する。

> 旧仕様の名残で `tokens` フィールドが残っている product.ts は、
> `node scripts/strip-product-tokens.mjs --write` で一括除去できる。

### デザインを変更する（= SSoT を 1 箇所だけ編集）

`packages/design-system/src/tokens.ts` と `theme.css` の `:root` を**同じ値で**更新する。
両アプリのコンポーネントは変更不要。
