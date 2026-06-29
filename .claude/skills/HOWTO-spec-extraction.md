# コードベースから仕様書を作る手順

ドキュメントが整っていないプロダクトのコードベースを読み取り、SpecVault に仕様書として表示するまでの手順。

---

## 仕様化の対象スコープ

**対象（画面）**: ユーザーがナビゲートする単位。ルーターに対応するページコンポーネント、または SPA の主要ビュー。

**対象外（実装の部品）**: UI コンポーネント（Sidebar, ChatMessage など）やフック（useChat など）は仕様化の対象外。これらは画面設計書の「使用コンポーネント」「使用フック」として記述されれば十分。

---

## 前提

- 対象のコードベースがローカルに存在すること
- SpecVault (`docs-vault`) のプロジェクトで作業していること

---

## Step 1 — 画面を発見する

```
/discover-screens <対象コードベースのパス>
```

**例:**

```
/discover-screens ~/okamu-agent
```

### 内部で行われること

1. `package.json` を読んでフレームワークを自動検出する
2. ルーティングの有無を判定する
   - **ルーターあり** (Next.js / React Router / Expo): ルーティング定義から画面ファイルのみを収集する
   - **ルーターなし (SPA)**: App.tsx を 1 件の画面として収集する（components/ hooks/ は対象外）
3. 各画面ファイルを読んで画面名・カテゴリ・複雑度を推定する
4. 画面が依存するコンポーネント・フックを `usedComponents` / `usedHooks` として記録する（仕様書の参照用）
5. スクラッチパッドに `screens-inventory.json` を書き出す

### 出力されるもの

- ターミナルに画面一覧の表が表示される
- `id`（次のステップで使う）・カテゴリ・複雑度が確認できる

```
検出されたフレームワーク: React Router v7
アプリ種別: multi-screen
プロダクト候補: okamu-agent (okamu-agent)

## 発見した画面（2件）
※ components/ hooks/ は画面設計書の記述対象として収集済み（仕様化対象外）

| # | 画面名         | ファイル                          | カテゴリ                 | 複雑度 |
|---|----------------|-----------------------------------|--------------------------|--------|
| 1 | セッション一覧 | web/src/pages/SessionListPage.tsx | ナビゲーション・会話管理 | medium |
| 2 | チャット画面   | web/src/pages/ChatPage.tsx        | チャット・メッセージング | high   |

## 次のステップ
/extract-spec --target <targetPath> --product okamu-agent --screens "session-list,chat"
```

---

## Step 2 — 仕様書を生成して specs/ に追加する

Step 1 の表を見て、このバッチで仕様化する画面の `id` を選んで実行する。

```
/extract-spec --target <パス> --product <productId> --screens "<id1,id2,...>"
```

**例:**

```
/extract-spec --target ~/okamu-agent --product okamu-agent --screens "session-list,chat"
```

### 内部で行われること

1. `screens-inventory.json` を読んで指定した id の画面情報を取得する
2. `specs/<productId>/product.ts` と `types.ts` を確認してプロダクトが新規かどうかを判定する
3. **新規プロダクトの場合**: 変更内容を表示してユーザーに確認を取る（`types.ts` の `ProductId` 型更新を含む）
4. 各画面を並列エージェントが読んで `SpecFile` オブジェクトを生成する（Workflow）
   - 各設計書に「使用コンポーネント」「使用フック」セクションを自動記述する
5. 生成された仕様書のプレビューを表示して書き込み確認を取る
6. 確認後、以下の順で書き込む:
   - `types.ts` の `ProductId` 型を更新（新規プロダクトのみ）
   - `specs/<productId>/product.ts` を作成（新規プロダクトのみ）
   - `specs/<productId>/<screen-id>.ts` を 1 ファイルずつ作成
7. `vp check` で型チェックを実行してエラーを報告する

---

## Step 3 — 残りの画面を順次追加する

同じ `--product` を指定して繰り返す。2回目以降はプロダクトエントリの生成がスキップされ、Spec のみ追記される。

```
/extract-spec --target ~/okamu-agent --product okamu-agent --screens "settings"
```

---

## バッチサイズの目安

複雑度に応じて1バッチあたりの画面数を調整する。

| 複雑度 | 目安   | 理由                            |
| ------ | ------ | ------------------------------- |
| low    | 4〜6件 | 表示のみ、Workflow が軽い       |
| medium | 3〜4件 | ローカル state あり、適度な量   |
| high   | 1〜2件 | API通信・副作用が多く生成が重い |

---

## トラブルシューティング

### `screens-inventory.json` が見つからないと言われた

Step 1 を先に実行していない。`/discover-screens <パス>` を実行すること。

### 型エラーが出た

`vp check` 後にエラーが報告された場合、エラー内容を確認して手動で修正する。よくある原因:

- `productId` に使えない文字（ハイフンは OK、スペース・大文字は NG）
- `content` 文字列内にエスケープされていないバックティックがある

### 生成された仕様書の内容が薄い

画面が小さい（50行以下）か、コンポーネントへの委譲が多い場合は usecase が空になることがある。これは正常。`--dry-run` オプションで書き込み前に確認できる。

```
/extract-spec --target ... --product ... --screens "..." --dry-run
```
