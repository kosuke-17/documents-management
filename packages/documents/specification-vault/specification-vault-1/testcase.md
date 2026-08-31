# テストケース

```mermaid
sequenceDiagram
  actor AI as AI
  participant FS as 機能フォルダ
  participant App as 可視化アプリ
  AI->>FS: 4正本とAI-DLC成果物を保存
  App->>FS: 成果物を読み込む
  App-->>AI: 検証状態と内容を表示
```

この図は、AIがファイルを生成し、アプリが同じ機能フォルダから読み込んで検証状態を表示する関係を表す。

## 確認項目

1. 4つの正本ファイルが存在する。
2. 各MarkdownにMermaid図が存在する。
3. AI-DLC成果物のIDと参照が検証できる。
