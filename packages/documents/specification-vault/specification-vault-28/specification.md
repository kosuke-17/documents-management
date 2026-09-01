# TestCaseキーボード操作

- Document ID: `SPECIFICATION-VAULT-28`
- Feature ID: `SPECVAULT-28`
- Status: Review

更新日: 2026-09-01

## 目的

入力中の誤作動を避けながら、タブ切替・新規作成・一覧選択をキーボードで操作する。

## 機能要件

1. `SPECVAULT-28-REQ-01` 非入力中の`E`でGherkin、`H`で履歴、`N`で新規作成を実行する
2. `SPECVAULT-28-REQ-02` 上下キーで検索後の一覧範囲内を移動する
3. `SPECVAULT-28-REQ-03` input・textarea・contentEditableではショートカットを抑止し、Escapeでblurする

## 受け入れ条件

- [ ] `SPECVAULT-28-TC-01`: タブを切り替える
- [ ] `SPECVAULT-28-TC-02`: 一覧を上下移動する
- [ ] `SPECVAULT-28-TC-03`: 入力中の誤作動を防ぐ

## 依存

- `SPECIFICATION-VAULT-22`
- `SPECIFICATION-VAULT-23`
- `SPECIFICATION-VAULT-27`

## 境界

ショートカットはwindow単位で処理し、入力中はEscape以外をアプリ操作へ流さない。
