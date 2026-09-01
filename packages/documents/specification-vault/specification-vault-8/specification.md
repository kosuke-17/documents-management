# タグ絞り込みファーストビュー

- Document ID: `SPECIFICATION-VAULT-8`
- Feature ID: `SPECVAULT-08`
- Status: Review

更新日: 2026-09-01

## 目的

未選択時のファーストビューからタグを選び、検索と組み合わせて対象仕様を絞り込む。

## 機能要件

1. `SPECVAULT-08-REQ-01` 選択projectのSpecificationから重複しないタグ一覧を生成する
2. `SPECVAULT-08-REQ-02` タグを選択・再選択してfilterを設定・解除する
3. `SPECVAULT-08-REQ-03` テキスト検索とタグfilterをAND結合し、結果件数を表示する

## 受け入れ条件

- [ ] `SPECVAULT-08-REQ-01` タグ候補生成を再現できる
- [ ] `SPECVAULT-08-REQ-02` タグtoggleを再現できる
- [ ] `SPECVAULT-08-REQ-03` 複合絞り込みを再現できる

## 非スコープ

タグ編集、階層タグ、利用頻度ランキングは扱わない。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
