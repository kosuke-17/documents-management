---
name: verify-specification
description: >
  specification-vault の既存 Specification を対象ソースコードと突き合わせ、記述内容がコードの現状と一致しているか検証するスキル。
  ユーザーが「仕様を検証したい」「コードと仕様が合っているか確認して」「Specを検証して」「仕様の正しさを確認して」
  「/verify-specification」と言ったときに使う。乖離が見つかれば Specification を修正し、`codeRefs` と `source`（検証コミット・日時）
  を更新する。新しい画面や機能を Specification に追加することはしない（それは /extract-specification の役割）。
---

# verify-spec

`apps/specification-vault/specifications/<projectId>/<spec>.ts` の内容を、対応するソースコード（`project.ts` の `repo.path`）
と突き合わせて正しさを検証し、`codeRefs` / `source` を更新するスキル。

## 前提

- `project.ts` に `repo: { path, defaultBranch }` が設定されていること。
  未設定の場合はユーザーにリポジトリのローカルパスを確認してから追記する。
- 検証はローカルにチェックアウト済みのコードを直接読んで行う。ネットワークアクセスやリモート取得は行わない。

## 呼び出し方

```
/verify-specification --project <projectId> --spec <specificationId>
```

`--spec` を省略した場合はそのプロジェクトの全 Specification を対象にする。

## 手順

### Step 1 — 対象を確定する

`apps/specification-vault/specifications/<projectId>/project.ts` を読み、`repo.path` を取得する（`~` はホームディレクトリに展開）。
`repo` が無ければユーザーに尋ねて追記してから進める。

対象 Specification ファイル（`apps/specification-vault/specifications/<projectId>/<spec>.ts`）を読む。

### Step 2 — 検証項目を洗い出す

Specification の `content`（Markdown）から次の主張を抽出する:

- `## 画面構成` — 表示される UI 要素
- `## 使用コンポーネント` / `## 使用フック` — 参照しているファイルパス（存在する場合）
- `## ユーザーアクション` — ユーザーが行える操作
- `## 受け入れ条件` の Gherkin — Scenario ごとの Given/When/Then

`codeRefs` が既にあればそれを、無ければ `## 使用コンポーネント` / `## 使用フック` の箇条書きから
候補パスを抜き出す（例: `` `web/src/components/Foo.tsx` — 説明 ``）。

### Step 3 — コードを読んで裏取りする

`repo.path` を基点に、Step 2 で洗い出した各パスが実在するか確認する。

- **存在しない場合**: `find` / `grep` でファイル名から実際の場所を探す。移動・リネームであれば
  正しいパスに置き換える。見つからなければ「コードから判断不能」として記録する。
- **存在する場合**: ファイルの中身を読み、Specification の主張（画面構成・ユーザーアクション・Gherkin の
  Given/When/Then）がコードの実装と一致しているか確認する。

判定は3種類:

| 判定         | 意味                                                                       |
| ------------ | -------------------------------------------------------------------------- |
| 確認済み     | コードを読んで主張の正しさが裏付けられた                                   |
| コードと乖離 | コードの実装が Specification の記述と異なる（パス・挙動どちらも含む）      |
| 判断不能     | 対応するコードが見つからない、または画面単位の主張でコードから判定できない |

### Step 4 — Specification を修正する

乖離が見つかった箇所は Specification の `content`（該当する箇条書きや Gherkin の記述）を実態に合わせて修正する。
**新しい画面や機能の追加はしない** — 既存の記述を正すことだけがこのスキルの役割。

`codeRefs` を実在する正しいパスで更新する（無ければ新規追加）:

```typescript
codeRefs: [
  { path: "web/src/components/Foo.tsx", note: "簡潔な役割の説明" },
],
```

`source` を今回の検証結果で更新する:

```typescript
source: {
  commit: "<repo.path で `git rev-parse HEAD` した値>",
  verifiedAt: "<今日の日付 YYYY-MM-DD>",
},
```

### Step 5 — 型チェックとレポート

`apps/specification-vault` で `npx tsc --noEmit -p tsconfig.json` を実行し、壊れていないか確認する。

以下を報告する:

- 確認済み件数 / 乖離修正件数 / 判断不能件数
- 乖離があった場合、修正前後の差分の要約

## 関連

- ドリフト検知（コード変更後に再検証が必要な Specification を機械的に洗い出す）:
  `node scripts/check-specification-drift.mjs`
- 新しい画面の Specification を新規生成する場合は `/discover-screens` → `/extract-specification` を使う（このスキルの対象外）。
