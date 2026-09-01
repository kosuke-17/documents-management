# テストケース検索

- Document ID: `SPECIFICATION-VAULT-22`
- Feature ID: `SPECVAULT-22`
- Status: Review

更新日: 2026-09-01

## 目的

選択中プロジェクトのテストケースを、タイトルまたはタグの部分一致でセッション内検索する。

## 機能要件

1. `SPECVAULT-22-REQ-01` 検索語の前後空白と先頭の`#`を除去する
2. `SPECVAULT-22-REQ-02` 選択中プロジェクトのタイトルを部分一致で検索する
3. `SPECVAULT-22-REQ-03` タグを部分一致で検索し、0件時は空状態を表示する

## 受け入れ条件

- [ ] `SPECVAULT-22-TC-01`: タイトルで絞り込む
- [ ] `SPECVAULT-22-TC-02`: タグ記法で絞り込む
- [ ] `SPECVAULT-22-TC-03`: 一致しない検索

## 依存

- `SPECIFICATION-VAULT-21`

## 境界

現行検索は大小文字を正規化せず、タイトルとタグの部分一致である。
