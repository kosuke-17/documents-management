# テストケース内容のセッション編集

- Document ID: `SPECIFICATION-VAULT-24`
- Feature ID: `SPECVAULT-24`
- Status: Review

更新日: 2026-09-01

## 目的

タイトルとGherkinをブラウザセッション内で編集し、保存操作でライブ表示へ反映する。

## 機能要件

1. `SPECVAULT-24-REQ-01` タイトル入力を選択中テストケースの状態へ即時反映する
2. `SPECVAULT-24-REQ-02` 閲覧・編集モードを切り替え、Gherkin変更を未保存状態として保持する
3. `SPECVAULT-24-REQ-03` 編集欄のTab入力を2空白へ変換し、行番号スクロールを同期する
4. `SPECVAULT-24-REQ-04` 保存時にGherkinと更新時刻を反映し、確認済みIDをリセットする

## 受け入れ条件

- [ ] `SPECVAULT-24-TC-01`: タイトルを編集する
- [ ] `SPECVAULT-24-TC-02`: Gherkinドラフトを編集する
- [ ] `SPECVAULT-24-TC-03`: Tab入力とスクロールを同期する
- [ ] `SPECVAULT-24-TC-04`: 編集内容を保存する

## 依存

- `SPECIFICATION-VAULT-23`

## 境界

変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。
