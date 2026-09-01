# 文書ID・共通ドメイン契約

- Document ID: `SPECIFICATION-VAULT-2`
- Feature ID: `SPECVAULT-02`
- Status: Review

更新日: 2026-09-01

## 目的

SpecificationとTestCaseが同じ文書ID規則とドメイン型を使い、識別子の解釈差や型の重複を防ぐ。

## 機能要件

1. `SPECVAULT-02-REQ-01` 大文字project keyと1始まり連番から文書IDを生成し、最後のハイフンで安全に解析する
2. `SPECVAULT-02-REQ-02` Project、Specification、TestCase、Usecaseの型を共有domain packageから参照する
3. `SPECVAULT-02-REQ-03` 欠落・形式不正・重複した文書IDをロード境界で拒否する

## 受け入れ条件

- [ ] `SPECVAULT-02-REQ-01` 正準ID生成・解析を再現できる
- [ ] `SPECVAULT-02-REQ-02` 共通型の参照を再現できる
- [ ] `SPECVAULT-02-REQ-03` ID整合性検証を再現できる

## 非スコープ

個別文書の採番UIや永続ストレージは扱わない。

## 完了条件

全要件に対応するTest Caseを実行し、実装差分、未実行項目、残存リスクを `construction/test-plan.md` に記録する。
