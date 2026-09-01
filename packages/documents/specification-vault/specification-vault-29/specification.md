# TestCaseモバイル一覧・詳細切替

- Document ID: `SPECIFICATION-VAULT-29`
- Feature ID: `SPECVAULT-29`
- Status: Review

更新日: 2026-09-01

## 目的

768px未満では一覧と詳細を同時表示せず、URL選択と戻る操作で単一ペインを切り替える。

## 機能要件

1. `SPECVAULT-29-REQ-01` viewport幅768px未満をモバイルとして追跡する
2. `SPECVAULT-29-REQ-02` 未選択時は一覧、選択またはnot-found時は詳細ペインだけを表示する
3. `SPECVAULT-29-REQ-03` 詳細の戻るボタンでプロジェクト一覧URLへ戻る
4. `SPECVAULT-29-REQ-04` モバイル時の一覧幅とURL表示をタップ・折返し向けに調整する

## 受け入れ条件

- [ ] `SPECVAULT-29-TC-01`: モバイル判定を更新する
- [ ] `SPECVAULT-29-TC-02`: 一覧から詳細へ進む
- [ ] `SPECVAULT-29-TC-03`: 詳細から一覧へ戻る
- [ ] `SPECVAULT-29-TC-04`: URL情報をモバイル表示する

## 依存

- `SPECIFICATION-VAULT-3`
- `SPECIFICATION-VAULT-20`
- `SPECIFICATION-VAULT-21`
- `SPECIFICATION-VAULT-23`

## 境界

判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。
