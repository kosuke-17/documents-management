# プロジェクト別仕様書一覧

- Document ID: `SPECIFICATION-VAULT-6`
- Feature ID: `SPECVAULT-06`
- Status: Review

更新日: 2026-09-01

## 目的

選択中ProjectのSpecificationだけを一覧表示し、目的の仕様書を選択できるようにする。

## 機能要件

1. `SPECVAULT-06-REQ-01` 選択中projectに属するSpecificationだけを一覧へ表示する
2. `SPECVAULT-06-REQ-02` 一覧項目にtitleとstatusを示し、documentIdで選択状態を識別する
3. `SPECVAULT-06-REQ-03` project切替時に一覧条件と選択URLを安全にリセットする

## 受け入れ条件

- [ ] `SPECVAULT-06-REQ-01` project別一覧を再現できる
- [ ] `SPECVAULT-06-REQ-02` 一覧項目と選択を再現できる
- [ ] `SPECVAULT-06-REQ-03` project切替を再現できる

## 非スコープ

本文検索とタグ絞り込みは機能7・8で扱う。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
