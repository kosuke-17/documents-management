# ADR-0001: フロントエンドアーキテクチャの選定

- **ステータス**: 採用
- **決定日**: 2026-06-27

## 背景

`App.tsx` が1364行に膨れ上がり、14個のコンポーネント・関数が1ファイルに混在している。
保守性向上のためコンポーネント分割を行うにあたり、ディレクトリ構成の方針を決定する必要があった。

## 検討した選択肢

### 1. Type-based（技術種別）

```
src/
  components/
  hooks/
  utils/
  types/
```

**メリット**

- シンプルで学習コストが低い
- 小規模プロジェクトでは直感的

**デメリット**

- 1機能に関連するコードが5〜7ディレクトリに散らばる
- スケールすると維持困難

---

### 2. Atomic Design

```
src/
  atoms/
  molecules/
  organisms/
  templates/
  pages/
```

**メリット**

- UIの再利用性が高い
- デザインシステムとの親和性が高い

**デメリット**

- ビジネスロジックの置き場が不明確
- ドメイン所有・ユースケース・チームスケールを解決しない
- ビジネスロジックを持つアプリには不向き（2025年時点での評価）

---

### 3. Feature-based（Hybrid / Level 2）

```
src/
  components/   # 共通UIのみ
  features/
    auth/
    spec/
    flow/
  hooks/
  utils/
```

**メリット**

- 規模不明な時のデフォルト推奨（複数の調査ソースで一致）
- シンプルさと機能分離のバランスが良い

**デメリット**

- 1機能のロジックが複数フォルダに残る場合がある

---

### 4. Feature-Sliced Design（FSD）

```
src/
  app/
  pages/
  widgets/
  features/
  entities/
  shared/
```

**メリット**

- ビジネス言語でフォルダが構造化される
- 各スライスにUI・状態・ユーティリティが凝集
- 単方向依存ルールで循環参照を防ぐ

**デメリット**

- 学習コストが高い
- 厳格なレイヤー構造が小〜中規模にはオーバーエンジニアリングになりやすい

---

### 5. Colocation（同一ディレクトリ集約）

```
src/features/specification/
  SpecificationDetail.tsx
  SpecificationDetail.test.tsx
  useSpec.ts
  spec.types.ts
```

**メリット**

- 関連ファイルが近くにある
- 削除・移動が容易

**デメリット**

- アーキテクチャというより「原則」であり、単独では構造が決まらない

---

## 決定: Feature-based + Colocation

Feature-based をベースとし、各 feature ディレクトリ内では Colocation 原則を適用する。

### 理由

- SpecificationVault の機能ドメインが **Markdown表示・フロービューア・仕様書管理** の3つに明確に分かれており、Feature-based との相性が良い
- チームが小規模（個人〜数人）で FSD のような厳格なルールは不要
- Colocation により各機能の関連ファイルを近くに置き、削除・変更のコストを下げる

### 採用するディレクトリ構成

```
src/
  features/
    flow/        # FlowCanvas, FlowView, NodePanel + helpers
      index.ts   # public API（外部からはここ経由でimport）
    markdown/    # MarkdownView, GherkinLine, parseInline
      index.ts
    spec/        # SpecificationList, SpecificationDetail, MobileSpecCards, FirstView
      index.ts
    tokens/      # TokensView
      index.ts
  components/    # 複数featureをまたぐ共通UIがあれば置く
  hooks/         # useIsMobile など横断的フック
  utils/         # themeStyle, cx など横断的ユーティリティ
  types.ts       # 既存の共有型定義
  data.ts        # 既存のデータ定義
  App.tsx        # ルートコンポーネントのみ
  main.tsx
  styles.css
```

### Colocation の運用ルール

- 各 `features/xxx/` 内にコンポーネント・フック・型・テストを同居させる
- 外部からのimportは必ず `features/xxx/index.ts` 経由とする（内部構造を隠蔽）
- feature をまたぐ依存が生まれたら `components/` または `hooks/` に昇格させる

## 参照ソース

- https://dev.to/itswillt/folder-structures-in-react-projects-3dp8
- https://feature-sliced.design/docs/about/alternatives
- https://feature-sliced.design/blog/frontend-folder-structure
- https://dev.to/m_midas/atomic-design-and-its-relevance-in-frontend-in-2025-32e9
