# 共有デザインシステム接続

- Document ID: `SPECIFICATION-VAULT-3`
- Feature ID: `SPECVAULT-03`
- Status: Review

更新日: 2026-09-01

## 目的

SpecificationとTestCaseを単一のライトグラスデザインシステムへ接続し、見た目と意味色の正を共有する。

## 機能要件

1. `SPECVAULT-03-REQ-01` 共有theme.cssをアプリのglobal styleとして読み込み、CSS変数を適用する
2. `SPECVAULT-03-REQ-02` Tailwindのapp-* classを共有presetから解決する
3. `SPECVAULT-03-REQ-03` Specification状態色をsemantic tokenから参照し、project別themeを持たない

## 受け入れ条件

- [ ] `SPECVAULT-03-REQ-01` 共有テーマ読込を再現できる
- [ ] `SPECVAULT-03-REQ-02` 共有preset接続を再現できる
- [ ] `SPECVAULT-03-REQ-03` 意味色と単一テーマを再現できる

## 非スコープ

新しいテーマ、project別token、ブランド別skinは扱わない。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
