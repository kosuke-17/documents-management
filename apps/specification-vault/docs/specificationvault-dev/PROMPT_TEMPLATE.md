# PROMPT_TEMPLATE.md — 新チャット起動用プロンプト

## 使い方

新しいチャットを開いて、このファイルの「コピー用プロンプト」セクションの内容をそのままClaudeに送る。
zipファイルを添付してから送信すること。

---

## コピー用プロンプト

```
添付のzipファイルはSpecVaultという仕様書管理ツールのプロジェクト一式です。

まず以下の順序でファイルを読んでください：
1. CLAUDE.md
2. SKILL.md
3. DESIGN.md
4. feature-spec.md

読み終えたら、SKILL.mdの手順に従ってspec-manager.jsxをゼロから再構築し、
最終的に全ドキュメント込みのzipを納品してください。

サンプルデータはデフォルト（Aurora / Forge / Lumis）のままで構いません。
```

---

## カスタマイズするとき

管理したいプロダクトが決まっている場合は、プロンプトの末尾に以下を追加する：

```
以下のプロダクトでサンプルデータを作成してください：

プロダクト1:
  名前: [プロダクト名]
  概要: [一言説明]
  テーマ: [ダーク/ライト、メインカラーのイメージ]

プロダクト2:
  名前: [プロダクト名]
  ...
```

---

## 期待される成果物

Claudeが返すのは以下の2つ：

1. **Artifact（React）** — spec-manager.jsx がその場で動くプレビュー
2. **zipファイル** — 以下の9ファイルを含む

```
specification-vault/
├── README.md
├── spec-manager.jsx
├── DESIGN.md
├── CLAUDE.md
├── SKILL.md
├── PROMPT_TEMPLATE.md
├── chat-history.md
├── design-decisions.md
└── feature-spec.md
```

---

## トラブルシューティング

### Claudeがファイルを読まずにいきなり作り始めた

→「まずCLAUDE.mdとSKILL.mdを読んでから作業してください」と指示する。

### Artifactでエラーが出た

→「エラーメッセージをそのまま貼り付けて」Claudeに渡す。
CLAUDE.mdのデバッグTipsに対処法がある。

### 途中で出力が切れた

→「続きをSection Dから生成して」のように、SKILL.mdのセクション名を指定して続きを依頼する。

### サンプルデータを自分のプロダクトに差し替えたい

→ 完成後に「INITIAL_SPECSを以下のプロダクトデータに差し替えて」と依頼する。
