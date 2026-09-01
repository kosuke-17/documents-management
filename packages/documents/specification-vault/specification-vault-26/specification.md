# 手動確認履歴と進捗表示

- Document ID: `SPECIFICATION-VAULT-26`
- Feature ID: `SPECVAULT-26`
- Status: Review

更新日: 2026-09-01

## 目的

手動確認を履歴へ記録し、チェック済みシナリオから一覧の進捗を導出する。

## 機能要件

1. `SPECVAULT-26-REQ-01` 確認時にscope・時刻・シナリオ結果を新しい履歴として先頭へ追加する
2. `SPECVAULT-26-REQ-02` 履歴を展開し、シナリオ別ステータスとステップ結果を表示する
3. `SPECVAULT-26-REQ-03` passシナリオIDを`checkedIds`へ同期する
4. `SPECVAULT-26-REQ-04` 全体件数と確認済み件数から未実行・実行中・完了を一覧表示する

## 受け入れ条件

- [ ] `SPECVAULT-26-TC-01`: 手動確認を履歴へ残す
- [ ] `SPECVAULT-26-TC-02`: 履歴詳細を展開する
- [ ] `SPECVAULT-26-TC-03`: 確認済みIDを同期する
- [ ] `SPECVAULT-26-TC-04`: 一覧進捗を更新する

## 依存

- `SPECIFICATION-VAULT-25`

## 境界

履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。
