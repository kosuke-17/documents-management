# SKILL.md — SpecificationVault ワンセッション構築スキル

## スキルの目的

このスキルは「仕様書管理ツール（SpecificationVault）をゼロから1回のセッションで構築する」ためのagent skillです。
過去のヒアリング・設計判断・実装経験をすべて織り込んでいるため、ユーザーへの確認を最小限に抑えながら完成品を届けます。

---

## トリガー条件

以下のような依頼が来たときにこのスキルを使う：

- 「仕様書管理ツールを作って」
- 「SpecificationVaultを作って」
- 「プロダクトごとのデザイントークンで仕様書を管理する画面が欲しい」
- 「CLAUDE.mdを渡すので、SpecificationVaultを再構築して」

---

## 事前確定済みの設計判断

以下はすでに確定済み。ユーザーに再確認しない。

| 項目                  | 決定内容                                               |
| --------------------- | ------------------------------------------------------ |
| 技術                  | React（単一JSXファイル、外部ライブラリなし）           |
| スタイリング          | インラインスタイル + デザイントークン                  |
| 仕様書フォーマット    | Markdown（Gherkinブロック対応）                        |
| フロー表現            | DAGフローチャート型（SVG自前実装）                     |
| フロー作成方法        | GUIエディタ（ノード追加・接続・削除）                  |
| AI生成フロー          | **使わない**（確定済み）                               |
| Gherkin配置           | 仕様書Markdown内の受け入れ条件セクション               |
| Gherkin目的           | 受け入れ条件・テスト仕様                               |
| フローとGherkinの連携 | **しない**（粒度が違うため）                           |
| レスポンシブ          | 768px境界でPC(3ペイン) / スマホ(スタック型) を切り替え |
| データ永続化          | なし（Artifactのメモリ内のみ）                         |

---

## 実行手順

### Step 1: ヒアリング（最小限）

以下の2点だけ確認する。他はデフォルト値を使う。

```
Q1. 管理したいプロダクトの名前と概要を教えてください。
    （デフォルト: Aurora / Forge / Lumis のサンプル3件で構築）

Q2. 特別に入れたいデザインテーマの方向性はありますか？
    （デフォルト: ダーク紫 / ダークグリーン / ライトブルー）
```

ユーザーが「デフォルトで良い」「すぐ作って」と言った場合はStep 1をスキップしてStep 2へ。

---

### Step 2: 実装

以下の順序で `spec-manager.jsx` を構築する。

#### 2-1. デザイントークン定義

```javascript
const PRODUCTS = {
  [id]: {
    id,
    name,
    description,
    icon,
    tokens: {
      // カラー
      bg,
      bgSurface,
      bgCard,
      border,
      accent,
      accentSoft,
      accentText,
      text,
      textMuted,
      textDim,
      tagBg,
      tagText,
      shadow,
      // フロー用
      nodeStart,
      nodeEnd,
      nodeError,
      // 形状
      radius,
      radiusSm,
      // フォント
      fontDisplay,
      fontMono,
    },
  },
};
```

**重要:** `accentSoft` は `accent + "22"` で生成する規則。

#### 2-2. サンプルデータ定義

各プロダクトに仕様書を2〜3件用意する。うち最低1件は：

- Gherkinブロック（`受け入れ条件` セクション）を含む
- ユースケース（フロー）を1件以上含む

**コードブロックを含むcontent文字列は必ず配列join形式で書く：**

```javascript
// NG: テンプレートリテラル内にバックティックを書かない
content: `\`\`\`bash ...`   // パースエラーになる

// OK
content: [
  "\`\`\`bash",
  "echo hello",
  "\`\`\`",
].join("\n"),
```

#### 2-3. レイアウトエンジン

```javascript
const NODE_W = 140,
  NODE_H = 56,
  COL_GAP = 100,
  ROW_GAP = 80,
  PAD = 40;

function layoutNodes(nodes) {
  // nodes[].x (列), nodes[].y (行) からSVG座標を計算
  // canvasW, canvasH も返す
}

function edgePath(x1, y1, x2, y2) {
  // cubic-bezier SVGパス文字列を返す
}
```

#### 2-4. コンポーネント実装順序

#### 2-4-0. 分割生成の原則（必ず守る）

`spec-manager.jsx` は1,000行を超えるため、**一度に全文を生成しない**。
以下のセクション単位で `create_file` を使い個別ファイルに書き出し、最後にbashで結合する。

```
/tmp/section_a.jsx  ← import + PRODUCTS + NODE_TYPES + STATUS
/tmp/section_b.jsx  ← INITIAL_SPECS
/tmp/section_c.jsx  ← layoutNodes + edgePath + nodeStyle + FlowCanvas
/tmp/section_d.jsx  ← NodePanel + FlowView
/tmp/section_e.jsx  ← GHERKIN_KEYWORDS + renderGherkinLine + renderMd
/tmp/section_f.jsx  ← useIsMobile + SpecificationList + SpecificationDetail + SpecManager
```

結合コマンド：

```bash
cat /tmp/section_a.jsx /tmp/section_b.jsx /tmp/section_c.jsx \
    /tmp/section_d.jsx /tmp/section_e.jsx /tmp/section_f.jsx \
    > /mnt/user-data/outputs/spec-manager.jsx

# バックティックバランス確認
python3 -c "
src=open('/mnt/user-data/outputs/spec-manager.jsx').read()
tc=src.count('\`')
print('backticks:', tc, 'even:', tc%2==0)
import re
bad=re.findall(r']\s*\.join\(..\\\\n..\)\n\s*(usecases|id|title)', src)
print('missing commas:', bad)
"
```

1. `nodeStyle(type, tokens, isSelected)` — ノード色ヘルパー
2. `FlowCanvas` — SVGフロー図（ノード・エッジ・編集ボタン）
3. `NodePanel` — ノード詳細パネル（表示・編集）
4. `FlowView` — UCタブ + FlowCanvas + NodePanel を束ねる
5. `GHERKIN_KEYWORDS` 定数 + `renderGherkinLine()`
6. `renderMd()` — Markdownレンダラー（gherkinブロック対応）
7. `useIsMobile()` フック
8. `SpecificationList` — カード一覧（PC/スマホ共用）
9. `SpecificationDetail` — 詳細パネル（PC/スマホ共用）
10. `SpecManager` — メインApp（PC/スマホレイアウト分岐）

#### 2-5. ノードタイプ

```javascript
const NODE_TYPES = {
  start: { label: "開始" },
  screen: { label: "画面" },
  decision: { label: "分岐" }, // ひし形で描画
  end: { label: "ゴール" },
  error: { label: "エラー" },
};
```

#### 2-6. Gherkinハイライトカラー（固定値・トークン非依存）

```javascript
const GHERKIN_KEYWORDS = {
  feature: { words: ["Feature:"], color: "#E879F9", weight: "700" },
  scenario: {
    words: ["Scenario:", "Scenario Outline:", "Background:"],
    color: "#38BDF8",
    weight: "700",
  },
  examples: { words: ["Examples:"], color: "#38BDF8", weight: "600" },
  step: { words: ["Given ", "When ", "Then ", "And ", "But "], color: "#4ADE80", weight: "600" },
  comment: { words: ["#"], color: "#6B7280", weight: "400" },
  tag: { words: ["@"], color: "#FB923C", weight: "400" },
};
```

#### 2-7. レスポンシブ分岐

```javascript
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return isMobile;
}
```

- スマホ：トップバー（← 戻る + プロダクトアイコンドット） + list/detail の2画面
- PC：サイドバー(195px) + 仕様書一覧(290px or 100%) + 詳細パネル(flex:1)

---

### Step 3: ドキュメント生成

以下の7ファイルを生成してzipにまとめる。

```
specification-vault/
├── README.md           # 概要・起動方法
├── spec-manager.jsx    # メインソース（最終版）
├── DESIGN.md           # デザイントークン・コンポーネント仕様
├── CLAUDE.md           # Claude向け開発ガイド
├── chat-history.md     # 要望〜完成までの会話履歴
├── design-decisions.md # 設計判断の記録
└── feature-spec.md     # 機能仕様まとめ
```

**DESIGN.md に必ず含める内容:**

- デザイン4原則
- 全トークンキーの定義表
- プロダクトごとのトークン値一覧（コンセプト説明付き）
- タイポグラフィスケール
- コンポーネント仕様（ノード形状・サイズ・エッジ仕様）
- Gherkinブロックの固定カラー定義
- PC/スマホレイアウト仕様
- 新プロダクト追加チェックリスト

**CLAUDE.md に必ず含める内容:**

- コンポーネント構成図
- データ構造（型定義）
- コーディングルール（バックティック禁止・トークン直書き禁止等）
- よくある修正パターン
- やってはいけないこと一覧（意図的未実装機能含む）
- デバッグTips
- 変更履歴

---

### Step 4: zip化して納品

```bash
mkdir -p /home/claude/specification-vault
# 各ファイルを /home/claude/specification-vault/ に配置
cp /mnt/user-data/outputs/spec-manager.jsx /home/claude/specification-vault/
cd /home/claude && zip -r specvault.zip specification-vault/
cp specvault.zip /mnt/user-data/outputs/specvault.zip
```

`present_files` で `/mnt/user-data/outputs/specvault.zip` を提示する。

---

## 実装時の禁止事項

| 禁止                                         | 代替                     |
| -------------------------------------------- | ------------------------ |
| テンプレートリテラル内でのバックティック使用 | `["行"].join("\n")` 形式 |
| トークン値の直書き（`color: "#A78BFA"` 等）  | `tokens.accentText` 等   |
| 外部ライブラリの追加                         | 自前実装                 |
| `localStorage` / `sessionStorage`            | useState のみ            |
| ファイル分割                                 | 1ファイル完結を維持      |
| AI生成フロー機能の実装                       | ユーザー確定済み不要     |
| フローとGherkinの自動連携                    | 意図的に非連携           |

---

## よくあるバグと対処

### "Unexpected token, expected ','"

→ `].join("\n")` の後のカンマ忘れ、またはテンプレートリテラル内のバックティック

```python
# 検証コマンド（Python）
import re
src = open("spec-manager.jsx").read()
print(re.findall(r']\s*\.join\("\\n"\)\n\s*(usecases|id|title)', src))  # 空であればOK
print(src.count('`') % 2)  # 0であればOK
```

### ノードが重なって表示される

→ `nodes[].x` と `nodes[].y` に重複がないか確認

### スマホでサイドバーが表示されてしまう

→ `useIsMobile()` が正しく機能しているか、`if (isMobile)` 分岐が `return` 前に来ているか確認

---

## 品質チェックリスト（納品前）

- [ ] Artifactでエラーなく起動する
- [ ] 3プロダクトすべてでテーマ切り替えが動く
- [ ] 検索・タグフィルターが動く
- [ ] フロービューアのノードクリック・詳細表示が動く
- [ ] 編集モードでノード追加・接続・削除が動く
- [ ] Gherkinブロックがハイライト表示される
- [ ] スマホ幅（768px未満）で一覧→詳細の画面遷移が動く
- [ ] zipに7ファイルすべてが含まれている
- [ ] DESIGN.md と CLAUDE.md が最新の実装を反映している
