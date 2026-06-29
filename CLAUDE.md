# CLAUDE.md — SpecVault 開発ガイド

このファイルはClaudeがSpecVaultを開発・改修する際に必ず最初に読むガイドです。

---

## ⚡ 起動手順（新チャットでzipを受け取ったとき）

このzipを渡された場合、**最初に必ず以下の順序で読んでから作業を開始すること。**

```
1. CLAUDE.md      ← 今読んでいるこのファイル（全体把握）
2. SKILL.md       ← 再構築の実行手順・禁止事項・チェックリスト
3. DESIGN.md      ← デザイントークン・コンポーネント仕様
4. feature-spec.md ← 実装済み機能の全仕様
```

読み終えたら、ユーザーへの確認は **SKILL.md に記載の最大2問のみ** 行い、すぐに実装を開始する。
`spec-manager.jsx` の既存コードは参照用として使ってよいが、コピペではなく理解した上で再実装すること。

### 分割生成ルール（トークン切れ防止）

`spec-manager.jsx` は1,000行を超えるため、一度に全部出力しようとすると途中で切れる。
**必ず以下のセクション単位で分けて生成し、最後にbashで結合する。**

```
Section A: import + PRODUCTS（トークン定義）+ NODE_TYPES + STATUS
Section B: INITIAL_SPECS（サンプルデータ）
Section C: layoutNodes + edgePath + nodeStyle + FlowCanvas
Section D: NodePanel + FlowView
Section E: GHERKIN_KEYWORDS + renderGherkinLine + renderMd
Section F: useIsMobile + SpecList + SpecDetail + SpecManager（メインApp）
```

結合コマンド（bash_tool で実行）：

```bash
cat section_a.jsx section_b.jsx section_c.jsx \
    section_d.jsx section_e.jsx section_f.jsx \
    > /mnt/user-data/outputs/spec-manager.jsx
```

---

## プロジェクト概要

**SpecVault** は、複数プロダクトの仕様書をプロダクトごとのデザイントークンで表示する閲覧・管理ツールです。Claude.ai の React Artifact として動作します。

### 主要ファイル

| ファイル              | 役割                                 |
| --------------------- | ------------------------------------ |
| `spec-manager.jsx`    | アプリ本体。これ1ファイルで完結      |
| `DESIGN.md`           | デザイントークン・コンポーネント仕様 |
| `feature-spec.md`     | 実装済み機能の仕様まとめ             |
| `design-decisions.md` | 設計判断の背景・見送り機能の理由     |
| `chat-history.md`     | 要望〜完成までの会話履歴             |

---

## アーキテクチャ

### コンポーネント構成

```
SpecManager（メインApp）
  ├─ useIsMobile()               # レスポンシブ判定フック
  ├─ SpecList                    # 仕様書カード一覧（PC/スマホ共用）
  ├─ SpecDetail                  # 仕様書詳細（PC/スマホ共用）
  │    ├─ renderMd()             # Markdownレンダラー
  │    │    └─ renderGherkinLine() # Gherkin行ハイライト
  │    └─ FlowView               # フロービューア
  │         ├─ FlowCanvas        # SVGフロー図
  │         └─ NodePanel         # ノード詳細パネル
  └─ [PC layout / Mobile layout] # 768px境界でレイアウト分岐
```

### データ構造

```javascript
// プロダクト
PRODUCTS[id] = {
  id, name, description, icon,
  tokens: { bg, bgSurface, bgCard, border, accent, accentSoft,
            accentText, text, textMuted, textDim, radius, radiusSm,
            fontDisplay, fontMono, tagBg, tagText, shadow,
            nodeStart, nodeEnd, nodeError }
}

// 仕様書
spec = {
  id, productId, title, category, tags[],
  updatedAt, status,           // "approved" | "review" | "draft"
  content,                     // Markdown文字列（Gherkinブロック含む可）
  usecases: [usecase]
}

// ユースケース
usecase = {
  id, title, description,
  nodes: [node],
  edges: [edge]
}

// ノード
node = {
  id,
  type,        // "start" | "screen" | "decision" | "end" | "error"
  label,       // 表示名（12文字以上は自動truncate）
  x, y,        // グリッド座標（列・行）整数値
  description, // 詳細テキスト
  imageUrl     // スクリーンショット画像URL（省略可）
}

// エッジ
edge = {
  id,
  from,  // node.id
  to,    // node.id
  label  // 条件ラベル（例: "成功", "失敗"）
}
```

---

## コーディングルール

### 絶対に守ること

1. **トークンの直書き禁止**

   ```jsx
   // NG
   <div style={{ color: "#A78BFA" }}>

   // OK
   <div style={{ color: tokens.accentText }}>
   ```

2. **テンプレートリテラル内にバックティックを書かない**
   コードブロック（` ``` `）を含む文字列データは必ず配列join形式で書く。

   ```javascript
   // NG（パースエラーになる）
   content: `## コード例\n\`\`\`bash\necho hello\n\`\`\``;

   // OK
   content: ["## コード例", "\`\`\`bash", "echo hello", "\`\`\`"].join("\n");
   ```

3. **外部ライブラリを追加しない**
   フロー図はSVG自前実装、Markdownは自前パーサーを使う。依存関係ゼロが前提。

4. **スタイルはすべてインライン**
   CSS classや外部スタイルシートは使わない。

5. **1ファイル完結を維持する**
   `spec-manager.jsx` を分割しない。Artifact上で動く単一ファイルである必要がある。

### 推奨パターン

**新しいコンポーネントを作る場合:**

```jsx
function MyComponent({ tokens, ...props }) {
  // tokensを受け取り、すべての色・フォントはここから参照
}
```

**条件付きスタイル:**

```jsx
style={{
  background: isActive ? tokens.accentSoft : "transparent",
  border: `1px solid ${isActive ? tokens.accent + "66" : tokens.border}`,
}}
```

**フロント/モバイル共用コンポーネント:**
`SpecList` や `SpecDetail` のように、PCとスマホで同じコンポーネントを再利用する。レイアウトの分岐は `SpecManager` 側で行う。

---

## よくある修正パターン

### 新しいプロダクトを追加する

`PRODUCTS` オブジェクトにエントリを追加し、`INITIAL_SPECS` にサンプル仕様書を追加する。トークンキーの漏れに注意（`DESIGN.md` のチェックリスト参照）。

### 新しいノードタイプを追加する

1. `NODE_TYPES` にエントリ追加
2. `nodeStyle()` 関数にケース追加
3. `FlowCanvas` のノード描画部分に形状追加（必要な場合）

### Markdownに新しい要素を対応させる

`renderMd()` 関数の `while` ループ内に条件分岐を追加する。既存のパターンを参考に実装する。

### デザイントークンを変更する

`PRODUCTS` オブジェクトの該当プロダクトのトークン値を変更するだけ。コンポーネント側の変更は不要。

---

## やってはいけないこと

| 禁止事項                                                     | 理由                                     |
| ------------------------------------------------------------ | ---------------------------------------- |
| `accentSoft` を独自計算で上書きする                          | `accent + "22"` の規則が崩れる           |
| フロー図にループエッジを追加する                             | DAG前提のレイアウト計算が破綻する        |
| `NODE_W` / `NODE_H` / `COL_GAP` / `ROW_GAP` を動的に変えるUI | キャンバスサイズ計算が複雑になる         |
| AI自動生成フロー機能を実装する                               | ユーザーが明示的に「使わない」と決定済み |
| ステートをコンポーネント外のグローバル変数に持つ             | React の状態管理フローが壊れる           |
| `localStorage` / `sessionStorage` を使う                     | Artifact環境では動作しない               |

---

## 未実装・将来検討事項

以下は設計上の議論で挙がったが**意図的に未実装**にしている機能。ユーザーの要望なく勝手に実装しないこと。

- ドラッグ&ドロップでのノード移動
- ノードのループ・後戻りエッジ
- AI自然言語→フロー自動生成
- Mermaidインポート
- フローとGherkinの自動連携
- ファイルシステムへの書き出し・読み込み（ローカルファイル連携）

---

## デバッグTips

### Artifactでエラーが出たとき

**"Unexpected token, expected ','"** の場合:
→ テンプレートリテラル内にバックティックが含まれていないか確認。`].join("\n"),` のカンマ忘れも疑う。

**コンポーネントが描画されないとき:**
→ `tokens` が `undefined` になっていないか確認。プロダクト切り替え時に古い `tokens` を参照していないか確認。

**フロー図のノードが重なるとき:**
→ 同じ `x, y` 座標を持つノードがないか確認。`x` は列番号（0始まり）、`y` は行番号（0始まり）。

---

## 変更履歴

| バージョン | 主な変更                                             |
| ---------- | ---------------------------------------------------- |
| v1         | 仕様書一覧・検索・タグフィルター・Markdownプレビュー |
| v2         | フロービューア・ユースケース管理・GUIエディタ        |
| v3         | Gherkinシンタックスハイライト                        |
| v3.1       | バックティックエスケープバグ修正                     |
| v3.2       | スマホ対応（スタック型ナビゲーション）               |
