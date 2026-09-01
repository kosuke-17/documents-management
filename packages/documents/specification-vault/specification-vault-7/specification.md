# 仕様書テキスト検索

- Document ID: `SPECIFICATION-VAULT-7`
- Feature ID: `SPECVAULT-07`
- Status: Review

更新日: 2026-09-01

## 目的

タイトル・カテゴリ・タグから仕様書を即時に絞り込み、実装着手前の探索時間を短縮する。

## 機能要件

1. `SPECVAULT-07-REQ-01` 検索語をtrimし、先頭#を除去して小文字へ正規化する
2. `SPECVAULT-07-REQ-02` title、category、tagsのいずれかに一致する仕様書だけを表示する
3. `SPECVAULT-07-REQ-03` project切替時に検索語を消去し、該当なし状態を明示する

## 受け入れ条件

- [ ] `SPECVAULT-07-REQ-01` 検索語正規化を再現できる
- [ ] `SPECVAULT-07-REQ-02` 複数属性検索を再現できる
- [ ] `SPECVAULT-07-REQ-03` 検索状態管理を再現できる

## 非スコープ

全文検索index、曖昧検索、サーバー検索は扱わない。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
