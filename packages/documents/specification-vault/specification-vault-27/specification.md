# 新規テストケースのセッション作成

- Document ID: `SPECIFICATION-VAULT-27`
- Feature ID: `SPECVAULT-27`
- Status: Review

更新日: 2026-09-01

## 目的

選択プロジェクトに最小Gherkinテンプレートのテストケースをセッション内追加する。

## 機能要件

1. `SPECVAULT-27-REQ-01` Featureと1 Scenarioを含む最小Gherkinテンプレートを使う
2. `SPECVAULT-27-REQ-02` 選択プロジェクトの既存TestCase IDから暫定Document IDを採番する
3. `SPECVAULT-27-REQ-03` 新規ケースを一覧先頭へ追加し、その正準形式URLへ遷移する
4. `SPECVAULT-27-REQ-04` 作成物をセッション限定かつ正式採番前として扱う

## 受け入れ条件

- [ ] `SPECVAULT-27-TC-01`: 最小テンプレートを作る
- [ ] `SPECVAULT-27-TC-02`: 暫定IDを割り当てる
- [ ] `SPECVAULT-27-TC-03`: 一覧へ追加して開く
- [ ] `SPECVAULT-27-TC-04`: 再読込で破棄する

## 依存

- `SPECIFICATION-VAULT-20`
- `SPECIFICATION-VAULT-21`

## 境界

作成物は再読込で消える。暫定IDはSpecification側の採番済み番号を参照できず、ファイル保存時に正式採番が必要である。
