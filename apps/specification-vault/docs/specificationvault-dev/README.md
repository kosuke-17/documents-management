# SpecificationVault — 仕様書管理ツール

プロダクトごとのデザイントークンを持ち、仕様書・ユースケースフロー・Gherkin受け入れ条件を一元管理するReactアプリ。

## ファイル構成

```
specification-vault/
├── README.md                  # このファイル
├── spec-manager.jsx           # メインソース（Reactコンポーネント）
├── chat-history.md            # 要望〜完成までの全会話履歴
├── design-decisions.md        # 設計判断の記録
└── feature-spec.md            # 機能仕様まとめ
```

## 起動方法

Claude.ai の Artifact（React）として動作します。
`spec-manager.jsx` の内容をそのまま Artifact に貼り付けてください。

## 技術スタック

- React（useState / useMemo / useEffect）
- SVG（フロー図の自前レンダリング）
- 外部ライブラリ：なし
- スタイリング：インラインスタイル（デザイントークン動的適用）
