# 文書整合性・障害可視化

- Document ID: `SPECIFICATION-VAULT-32`
- Feature ID: `SPECVAULT-32`
- Status: Draft

更新日: 2026-09-01

## 目的

文書バンドルの欠落・ID不整合・投影欠落を検出し、利用者が機能単位で障害を確認できる状態を目指す。

## 機能要件

1. `SPECVAULT-32-REQ-01` 4正本の欠落を機能バンドルのerrorsへ収集する
2. `SPECVAULT-32-REQ-02` Specification/TestCaseのdocumentId形式と重複をロード境界で拒否する
3. `SPECVAULT-32-REQ-03` CLIで12必須成果物、番号、Mermaid、trace参照、Markdown記載ID一致を検証する
4. `SPECVAULT-32-REQ-04` バンドルerrorsとtrace障害を機能詳細画面へ表示する
5. `SPECVAULT-32-REQ-05` url・queryParams・codeRefs・source等の投影欠落を検出可能にする

## 受け入れ条件

- [ ] `SPECVAULT-32-TC-01`: 4正本欠落を検出する
- [ ] `SPECVAULT-32-TC-02`: 不正IDを拒否する
- [ ] `SPECVAULT-32-TC-03`: 全成果物とtraceを検証する
- [ ] `SPECVAULT-32-TC-04`: 障害を画面で確認する
- [ ] `SPECVAULT-32-TC-05`: 投影欠落を検出する

## 依存

- `SPECIFICATION-VAULT-4`
- `SPECIFICATION-VAULT-5`
- `SPECIFICATION-VAULT-11`
- `SPECIFICATION-VAULT-19`
- `SPECIFICATION-VAULT-20`
- `SPECIFICATION-VAULT-31`

## 境界

Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。
