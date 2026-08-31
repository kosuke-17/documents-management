# SpecificationVault — BDD テストケース管理 設計方針

## プロダクトビジョン

> **"テストを書くことを、摩擦のない習慣にする。"**

BDD テストの課題は、ツールが重くて使いにくいために「書くのが面倒」になることだ。
SpecificationVault は、Gherkin シナリオを書き・実行し・結果を確認するまでの
一連のワークフローを、**思考を止めずに完結できる環境**として設計する。

ツールは主役ではない。テスターが「次のシナリオを書きたい」と自然に感じる状態を作ることが、このプロダクトの目標である。

---

## 体験原則

Linear の設計思想から次の5原則を SpecificationVault に取り込む。

| 原則                 | SpecificationVault における意味                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| **Invisible**        | Gherkin の文章だけに集中できる。ツールの存在を意識させない                                      |
| **Speed**            | 検索・フィルター・ステップ実行は即座に反応する。待ち時間はゼロを目指す                          |
| **Opinionated**      | テストのステータスフローは決まっている（pending → running → pass/fail）。ユーザーに設定させない |
| **Signature Moment** | すべてのステップが pass になった瞬間だけを磨き込む。日常の「気持ちいい」を作る                  |
| **Focus**            | 一度に見せる情報は最小限。実行中は余計な UI を静かにする                                        |

---

## 技術構成

POC として `apps/specification-vault/` を独立アプリとして作成し、動作確認済み。
本実装では `apps/specification-vault/` に統合する（下記アーキテクチャ方針参照）。

| 項目               | 内容                                                           |
| ------------------ | -------------------------------------------------------------- |
| フレームワーク     | React 19                                                       |
| ビルドツール       | Vite (vite-plus)                                               |
| 言語               | TypeScript 5                                                   |
| スタイリング       | Tailwind CSS v3 + CSS カスタムプロパティ（デザイントークン）   |
| アイコン           | lucide-react                                                   |
| パッケージ管理     | pnpm (workspace)                                               |
| データ永続化       | なし（`import.meta.glob` による eager import、state 管理のみ） |
| 外部ライブラリ追加 | なし（依存ゼロ方針を継承）                                     |

### ディレクトリ構成（POC 実績）

```
apps/specification-vault/
  testcases/                   # テストケースデータ（.ts ファイル）
    {productId}/
      product.ts               # プロダクトメタデータ
      {testcase-id}.ts         # TestCaseFile
  src/
    types.ts                   # TestCase / TestRun / StepResult / TestStatus 型
    schema.ts                  # TestCaseFile / ProductFile 型
    loader.ts                  # testcases/**/*.ts の eager import
    constants.ts               # testStatuses / stepStatuses / GHERKIN_KEYWORDS
    hooks/useIsMobile.ts
    utils/theme.ts             # cx() ユーティリティ
    features/testcase/
      gherkinParser.ts         # Gherkin パーサー
      GherkinEditor.tsx        # 編集 + ライブプレビュー
      TestRunner.tsx           # ステップ実行シミュレーター
      TestCaseList.tsx         # サイドバー一覧
      TestCaseDetail.tsx       # タブ付き詳細ビュー
      TestRunHistory.tsx       # 実行履歴
      index.ts
```

---

## アーキテクチャ方針

- **既存 `specification-vault` への統合**: 新規アプリは作らない
- **テスト実行**: シミュレーション実行（ブラウザ完結、実コード実行なし）
- **Specification との紐付け**: TestCase は `specificationId` で既存 Specification と任意にリンク可能
- **外部ライブラリ追加なし**: 既存の制約（依存ゼロ）を維持

---

## UI 構成

```
specification-vault（既存）
  └─ サイドバー上部に「仕様書 / テスト」モード切替タブを追加
       ├─ 仕様書モード（現行のまま）
       └─ テストモード（新規）
            ├─ サイドバー: TestCaseList（テストケース一覧）
            └─ メイン: TestCaseDetail
                 ├─ Tab: Gherkin（GherkinEditor）
                 ├─ Tab: 実行（TestRunner）
                 └─ Tab: 履歴（TestRunHistory）
```

---

## インタラクション設計

### 即時フィードバック（Speed）

- 検索入力はデバウンスなしで即座にフィルタリング
- テストケース選択は遷移アニメーションなしで即座に詳細を表示
- Gherkin 編集のライブプレビューは入力ごとにリアルタイム更新

### ステップ実行フロー（Opinionated）

ユーザーは実行フローを設定しない。ボタンひとつで以下が順番に流れる。

```
pending（灰） → running（パルス） → pass（緑）
                                 ↘ fail（赤）← クリックで手動切り替え
```

### Signature Moment — 「全ステップ pass」の瞬間

全ステップが pass になった瞬間にのみ、控えめな視覚フィードバックを出す。
これ以外の画面には派手なエフェクトを入れない。

```
全 pass 判定 → サマリーバーが緑に点灯（0.3s フェード）
             + 「✓ All passed」テキストが 0.5s だけ浮かび上がる
```

### キーボードショートカット（Keyboard First）

| ショートカット | 動作                                     |
| -------------- | ---------------------------------------- |
| `R`            | 選択中のテストケースを実行（TestRunner） |
| `E`            | Gherkin タブへ移動                       |
| `H`            | 履歴タブへ移動                           |
| `N`            | 新規テストケース作成                     |
| `↑` / `↓`      | テストケースリストを移動                 |
| `Esc`          | 詳細パネルを閉じてリストに戻る           |

### Progressive Disclosure

- タグフィルターは「すべて」のみ最初から表示。クリックで展開
- 実行履歴の StepResult 詳細はクリックで展開（デフォルトは折りたたみ）
- 新規テストケースの gherkin は最小テンプレートのみ挿入し、ユーザーが書き足す

---

## データモデル

### TestCase

```typescript
type TestCase = {
  id: string;
  productId: ProductId; // 既存プロダクトとの紐付け
  specificationId?: string; // 任意: 対応する Specification の id
  title: string;
  tags: string[];
  gherkin: string; // Gherkin テキスト全文
  createdAt: string;
  updatedAt: string;
  runs: TestRun[]; // 過去の実行履歴
};
```

### TestRun

```typescript
type TestRun = {
  id: string;
  runAt: string;
  overallStatus: "pass" | "fail" | "partial";
  stepResults: StepResult[];
};
```

### StepResult

```typescript
type StepResult = {
  keyword: string; // Given / When / Then / And / But
  text: string;
  status: "pass" | "fail" | "skip" | "pending";
  error?: string;
};
```

---

## ファイル構成

### 新規作成

```
apps/specification-vault/
  testcases/
    aurora/
      login.ts               # メールOTPログイン シナリオ
      notification.ts        # 通知センター シナリオ
    lumis/
      dashboard.ts           # ダッシュボード ウィジェット シナリオ
      access-control.ts      # アクセス制御 シナリオ
    forge/
      cli-commands.ts        # CLIコマンド シナリオ
    okamu-agent/
      chat.ts                # チャット シナリオ

  src/
    features/testcase/
      index.ts
      gherkinParser.ts       # Gherkin パーサーユーティリティ
      TestCaseList.tsx       # サイドバー: テストケース一覧
      TestCaseDetail.tsx     # メイン: タブ付き詳細ビュー
      GherkinEditor.tsx      # Gherkin 編集（textarea + ライブプレビュー）
      TestRunner.tsx         # ステップ実行シミュレーター
      TestRunHistory.tsx     # 実行履歴一覧
```

### 変更ファイル

```
src/types.ts       # TestCase / TestRun / StepResult / TestStatus 型を追加
src/schema.ts      # TestCaseFile 型を追加
src/loader.ts      # testcases/**/*.ts を eager import するロジックを追加
src/App.tsx        # サイドバーにモード切替を追加、Tests ビューをルーティング
```

---

## 各コンポーネント仕様

### GherkinEditor

- **左ペイン**: `<textarea>`（等幅フォント、行番号なし）で Gherkin テキストを直接編集
  - ファイルを開いた瞬間にフォーカスが当たる（`autoFocus`）
  - タブキーはスペース2つとして挿入
- **右ペイン**: ライブ構文ハイライトプレビュー（入力ごとにリアルタイム更新）
- 「保存」ボタンで `updateTestCase` を呼び出し state を更新
- 未保存変更がある場合はタブラベルに `•` を表示

**ハイライト対象キーワード**:

| キーワード                                        | スタイル               |
| ------------------------------------------------- | ---------------------- |
| `Feature:`                                        | bold、`accentText`     |
| `Background:` / `Scenario:` / `Scenario Outline:` | semibold、`accentText` |
| `Given`                                           | 緑系固定色             |
| `When`                                            | 青系固定色             |
| `Then`                                            | `accentText`           |
| `And` / `But`                                     | `textMuted`            |
| `@tag`                                            | `tagBg` / `tagText`    |
| `# comment`                                       | italic、`textDim`      |
| `Examples:`                                       | `accentText`           |

### gherkinParser

- Feature 名、Background、Scenario / Scenario Outline を抽出
- 各 Scenario から Given/When/Then/And/But ステップを配列で返す
- Examples テーブルも保持（Scenario Outline 対応）

```typescript
type ParsedStep = { keyword: string; text: string };
type ParsedScenario = {
  type: "Background" | "Scenario" | "Scenario Outline";
  name: string;
  steps: ParsedStep[];
};
type ParsedFeature = { name: string; scenarios: ParsedScenario[] };

function parseGherkin(text: string): ParsedFeature { ... }
```

### TestRunner

1. `parseGherkin()` で Gherkin を解析してステップ一覧を表示
2. 各ステップは初期状態 `pending`（静かな灰色）
3. **「Run」ボタン**押下でシミュレーション開始:
   - ステップを順番に `running`（パルスアニメーション）→ `pass`（緑）へ遷移（300ms/step）
   - 手動で各ステップの status を `fail` に切り替え可能
4. 完了後、`overallStatus` を算出して TestRun を保存
5. 全 pass の場合のみ Signature Moment のフィードバックを表示
6. 結果サマリーバー（Pass N / Fail N / Total N）を下部に表示

### TestCaseList

- 検索・タグフィルター対応（即時フィルタリング）
- 各カードに最終実行ステータスバッジを表示（pass / fail / 未実行）
- キーボード `↑` `↓` でカード移動可能
- 「+ 新規」ボタンで空の TestCase を追加（最小 Gherkin テンプレートを挿入）

### TestCaseDetail

タブ構成:

| タブ    | キー | 内容                                 |
| ------- | ---- | ------------------------------------ |
| Gherkin | `E`  | GherkinEditor（編集 + プレビュー）   |
| 実行    | `R`  | TestRunner（シミュレーション実行）   |
| 履歴    | `H`  | TestRunHistory（過去の実行結果一覧） |

- ヘッダーに対応 Specification へのリンクを表示（`specificationId` が設定されている場合）
- タイトルはクリックでインライン編集可能

### TestRunHistory

- 実行日時・overallStatus・pass/fail/total 件数を一覧表示（新しい順）
- クリックで StepResult 詳細を展開（Progressive Disclosure）

---

## サンプルデータ方針

各プロダクトに 1〜2 件の TestCase を用意する。Gherkin は日本語で記述し、対応する既存 Specification と `specificationId` で紐付ける。

例（aurora/login.ts）:

```gherkin
Feature: メールOTPログイン
  ユーザーがメールアドレスとOTPを使ってログインできること

  Background:
    Given アプリが起動している
    And ログイン画面が表示されている

  Scenario: 正常ログイン
    Given 登録済みのメールアドレスを入力する
    When OTPリクエストボタンをタップする
    Then OTPメールが送信される
    And OTP入力画面が表示される
    When 正しいOTPを入力する
    Then ホーム画面に遷移する

  Scenario: 無効なOTPでのログイン失敗
    Given 登録済みのメールアドレスを入力する
    When OTPリクエストボタンをタップする
    And 誤ったOTPを入力する
    Then エラーメッセージ "OTPが正しくありません" が表示される
    And OTP入力画面に留まる
```

---

## 実装順序

1. `types.ts` / `schema.ts` — 型定義追加
2. `testcases/**/*.ts` — サンプルデータ作成
3. `loader.ts` — testcases ローディング追加
4. `gherkinParser.ts` — パーサーユーティリティ
5. `GherkinEditor.tsx` — エディタ + ハイライトプレビュー
6. `TestRunner.tsx` — 実行シミュレーター（Signature Moment 含む）
7. `TestCaseList.tsx` / `TestCaseDetail.tsx` / `TestRunHistory.tsx` — UI 組み立て
8. `App.tsx` — モード切替統合 + キーボードショートカット登録

---

## 制約・禁止事項

- 外部ライブラリ追加禁止
- `localStorage` / `sessionStorage` 使用禁止
- デザイントークンの直書き禁止（`tokens.*` 経由で参照、ステータス色は固定値として別管理）
- グローバル変数への state 保持禁止
- Signature Moment 以外への派手なアニメーション追加禁止
- 設定画面・カスタマイズオプションの追加禁止（Opinionated 原則）
