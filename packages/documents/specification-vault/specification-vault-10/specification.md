# Markdown仕様本文閲覧

- Document ID: `SPECIFICATION-VAULT-10`
- Feature ID: `SPECVAULT-10`
- Status: Review

更新日: 2026-09-01

## 目的

仕様本文を読みやすい構造へ変換し、要件・表・コード・受け入れ条件を一画面で確認できるようにする。

## 機能要件

1. `SPECVAULT-10-REQ-01` 見出し、段落、箇条書き、表、inline strong・code、code blockを描画する
2. `SPECVAULT-10-REQ-02` gherkin code blockを専用panelとkeyword highlightで表示する
3. `SPECVAULT-10-REQ-03` H2単位にsection分割し、個別または一括で展開・折り畳みできる
4. `SPECVAULT-10-REQ-04` 文書切替時に開閉状態を概要sectionへ初期化する

## 受け入れ条件

- [ ] `SPECVAULT-10-REQ-01` Markdown要素描画を再現できる
- [ ] `SPECVAULT-10-REQ-02` Gherkin表示を再現できる
- [ ] `SPECVAULT-10-REQ-03` section操作を再現できる
- [ ] `SPECVAULT-10-REQ-04` 閲覧状態初期化を再現できる

## 非スコープ

完全なCommonMark互換、HTML埋め込み、外部pluginは扱わない。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
