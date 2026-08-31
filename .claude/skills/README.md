# SpecificationVault Skills

大きな変更は `ai-dlc` を使い、企画から検証までの成果物を
`packages/documents/<product>/<product>-<number>/` に集約する。

## 全体パイプライン（仕様 → テスト）

```
コードベース ──/discover-screens──▶ 画面リスト ──/extract-specification──▶ specification-vault: specifications/
                                                                        │
                                                          /extract-testcases
                                                                        ▼
                                                            testcase-vault: testcases/
```

specification-vault で仕様（Gherkin 受け入れ条件を含む）を作り、その Gherkin を
`/extract-testcases` で testcase-vault のテストケースへ落とす。

## Workflow: コードベースから仕様書を作る

```
Step 1: /discover-screens <targetPath>
Step 2: /extract-specification --target <path> --project <id> --screens "<ids>"
```

### 全体フロー

```
/discover-screens ../my-app
   ↓
screens-inventory.json が生成される（画面リスト）
   ↓
/extract-specification --target ../my-app --project myapp --screens "login,dashboard"
   ↓
Workflow が並列でコードを読んで Specification オブジェクトを生成
   ↓
プレビューを確認 → data.ts に書き込み
   ↓
SpecificationVault に表示される
```

### 段階的な仕様化

複雑度に応じてバッチを分ける:

```bash
# 1回目: 認証系 (低複雑度 2画面)
/extract-specification --target ../app --project myapp --screens "login,signup"

# 2回目: メイン機能 (中複雑度 3画面)
/extract-specification --target ../app --project myapp --screens "dashboard,list,detail"

# 3回目: 設定系
/extract-specification --target ../app --project myapp --screens "settings,profile"
```

同じ `projectId` を指定し続ければ、Project エントリは初回のみ作成され、
以降は Specification だけが追記される。

## Skills

| Skill                                    | 用途                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------ |
| `discover-screens`                       | コードベースを探索して画面リストを作る                                   |
| `extract-specification`                  | 選んだ画面の仕様を生成して data.ts に追記する                            |
| `extract-testcases`                      | 既存 Specification の Gherkin を testcase-vault のテストケースに変換する |
| `verify-specification`                   | 既存 Specification をコードと突き合わせて乖離を是正する                  |
| `screen-spec-coverage`                   | 画面仕様書の「書かれていないこと」を重大度付きで洗い出す                 |
| `specificationvault-ubiquitous-language` | ドメイン語彙の辞書。禁止語と旧語彙の対応表を引く                         |
| `specificationvault-domain-model`        | コンテキスト・集約の地図と、未解決の問い（ホットスポット台帳）           |
| `ux-experience-design`                   | UI を描く前の体験設計（誰の・どんな感情を動かすか）                      |
| `web-design-craft`                       | 見た目・レイアウト・モーションの作り込み                                 |
| `viteplus-check-setup`                   | vite-plus プロジェクトに oxlint + oxfmt を一括セットアップ               |

## Subagents との対応

各 skill は `.claude/agents/` の 6 役から呼ばれることを前提にしている。

| Agent       | 役割               | 主に使う skill                                                                              |
| ----------- | ------------------ | ------------------------------------------------------------------------------------------- |
| `kuranushi` | PdM（蔵主）        | `ux-experience-design` / `screen-spec-coverage` / `specificationvault-ubiquitous-language`  |
| `shitsurae` | デザイナー（設え） | `web-design-craft`                                                                          |
| `fushin`    | FE 実装（普請）    | `web-design-craft` / `viteplus-check-setup`                                                 |
| `ishizue`   | 基盤（礎）         | `specificationvault-domain-model` / `specificationvault-ubiquitous-language`                |
| `utsushi`   | 仕様データ（写）   | `discover-screens` → `extract-specification` → `extract-testcases` / `verify-specification` |
| `kenbun`    | QA（検分）         | `screen-spec-coverage`                                                                      |

## Workflow Script

`.claude/workflows/extract-specification-workflow.js` — 画面ごとの並列抽出を担うコア。
直接呼ぶ必要はなく、`extract-specification` Skill 経由で自動起動される。
