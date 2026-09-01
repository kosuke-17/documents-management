# バンドルからSpecification・Project索引生成

- Document ID: `SPECIFICATION-VAULT-5`
- Feature ID: `SPECVAULT-05`
- Status: Review

更新日: 2026-09-01

## 目的

読み込んだバンドルを画面用のSpecificationとProject索引へ正規化し、安定して検索・選択できるようにする。

## 機能要件

1. `SPECVAULT-05-REQ-01` 仕様本文とtestcase本文からtitle、category、tags、status、updatedAtを抽出する
2. `SPECVAULT-05-REQ-02` 欠落メタデータへ安全なfallbackを適用し、UsecaseをSpecificationへ結合する
3. `SPECVAULT-05-REQ-03` productからProject索引を作り、文書ID一意性を検証して更新日降順に並べる

## 受け入れ条件

- [ ] `SPECVAULT-05-REQ-01` メタデータ抽出を再現できる
- [ ] `SPECVAULT-05-REQ-02` Specification正規化を再現できる
- [ ] `SPECVAULT-05-REQ-03` Project・ID索引を再現できる

## 非スコープ

url、queryParams、codeRefs、sourceの投影は機能32の既知課題として扱う。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
