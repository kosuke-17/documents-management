---
name: specificationvault-ubiquitous-language
description: SpecificationVault（コードベースから起こした仕様書と、そこから導出したテストケースを同じデザインシステム上で扱うツール）のユビキタス言語辞書。用語がどのコンテキストで何を意味するか、どの語を使ってはいけないかを引くときに使う。SpecificationVault の設計・実装・ドキュメント執筆・仕様書データ作成でドメイン語彙を選ぶ場面、および ishizue が型やフィールドに名前を付ける場面、utsushi が仕様書本文を書く場面で使う。2026-07-31 に略語（spec / docs / test）を全廃した経緯と、旧語彙から新語彙への対応表を保持する。この辞書の更新はユーザーの決定を経てのみ行い、agent が直接編集しない。
---

# SpecificationVault ユビキタス言語辞書

この辞書に載っている語は、**ユーザーの決定として確定した定義**です。会話・設計・コード・
ドキュメントでは、この辞書の語をこの意味で使います。

一次ソースは `CLAUDE.md` 第2章と `packages/domain/src/**` の型定義、および
projects-wiki の `projects/documents-management/decisions.md`（2026-07-31 の各項）です。
**この辞書と `packages/domain` が食い違ったら `packages/domain` が正**で、辞書側の記述漏れです。

## この辞書の範囲

**SpecificationVault というプロダクトのドメインだけ**を扱います。仕様化の対象となる
個々のプロジェクト（tamusite, okamu-agent 等）の業務語彙は、それぞれの仕様書の中にあり、
この辞書の管轄外です。両者を混ぜないでください。

## 引き方

辞書のキーは **（コンテキスト, 用語）の複合キー**です。

1. 自分がどのコンテキストの話をしているかを決める（共通 / 仕様 / テスト）
2. そのコンテキストの用語表を引く
3. どこにもなければ、その語はまだ承認されていない。**勝手に定義せず**、
   `specificationvault-domain-model` の台帳にホットスポットとして立てる

## 中核用語

| コンテキスト | 用語                     | 定義                                                                                                         | 型・所在                        |
| ------------ | ------------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| 共通         | **SpecificationVault**   | プロダクトのブランド名。package スコープ `@specificationvault/*` とリポジトリが名乗る                        | —                               |
| 共通         | **Project**              | ドキュメントをまとめる最上位のグルーピング。Backlog の projects に相当                                       | `domain/project.ts`             |
| 共通         | **projectId**            | ディレクトリ名と一致する小文字ケバブの識別子。例 `tamusite` / `okamu-agent`                                  | `ProjectId`                     |
| 共通         | **projectKey**           | documentId の先頭に載る大文字キー。`key` の明示指定が優先、無ければ `projectId` の大文字化                   | `projectKeyOf()`                |
| 共通         | **Document**             | コアの抽象。`Specification \| TestCase` の判別可能ユニオン                                                   | `domain/index.ts`               |
| 共通         | **DocumentType**         | `"SPECIFICATION"` \| `"TESTCASE"`                                                                            | `domain/document.ts`            |
| 共通         | **documentId**           | `<PROJECT_KEY>-<連番>` 形式の一意識別子。例 `TAMUSITE-1`                                                     | `DocumentId`                    |
| 共通         | **連番**                 | project 内で 1 始まり。**SPECIFICATION と TESTCASE が同一番号空間を共有する**                                | `nextSequence()`                |
| 仕様         | **Specification**        | `documentType` が `"SPECIFICATION"` の Document。Markdown 本文とフロー図を持つ                               | `domain/specification.ts`       |
| 仕様         | **Usecase**              | 1 本のフロー図。ノードとエッジの集合                                                                         | `Usecase`                       |
| 仕様         | **フローノード**         | フロー図の 1 要素。`start` / `screen` / `decision` / `end` / `error`。`x` は列番号・`y` は行番号（0 始まり） | `FlowNode`                      |
| 仕様         | **codeRefs**             | この Specification が参照するソースコード上のファイル（`project.repo.path` からの相対パス）                  | `CodeRef`                       |
| 仕様         | **source**               | 最後にコードと突き合わせて正しさを確認した時点の情報（`commit` と `verifiedAt`）                             | `SpecificationSource`           |
| 仕様         | **ドリフト**             | コードと仕様の乖離。`source.commit` の鮮度で機械的に検知する                                                 | `check-specification-drift.mjs` |
| テスト       | **TestCase**             | `documentType` が `"TESTCASE"` の Document。Gherkin シナリオを持つ                                           | `domain/testcase.ts`            |
| テスト       | **specificationId**      | この TestCase が対応する Specification の **documentId**。ファイル名の一致では紐付かない                     | `TestCase`                      |
| テスト       | **実行シミュレーション** | 実際のテストを走らせず、ステップの合否を人が記録していく操作                                                 | `TestRun` / `StepResult`        |

**Specification と TestCase の番号は一致しません。** 同一番号空間の連番を共有するため、
`TAMUSITE-1` の仕様に対応するテストが `TAMUSITE-15` になることは正常です。
「番号が揃っていないのは不整合ではないか」という疑いが出たら、この項に戻ってください。

## 禁止語（使ってはいけない語）

2026-07-31 に略語を全廃しました（decisions.md「ブランドを SpecificationVault に改称し、
略語（spec/docs/test）を全廃する」）。

| 禁止語                                          | 理由                                                           | 代わりに使う語                                                    |
| ----------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------------- |
| `spec` / `docs`（ドメイン語として）             | 略語。何の略かが読み手によって割れる                           | **Specification** / **Document**                                  |
| `test`（ドメイン語として）                      | テスト実行そのものと、管理対象のテストケースが混ざる           | **TestCase**                                                      |
| SpecVault / TestVault / docs-vault / test-vault | 旧ブランド・旧アプリ名。2 ブランド構成は実態と合っていなかった | **SpecificationVault** / `specification-vault` / `testcase-vault` |
| `product` / `productId`                         | Backlog の projects に相当する概念であり、product ではない     | **Project** / **projectId**                                       |
| `specId` / `fileId`                             | documentId 導入前の識別子。値の形式が違う                      | **specificationId** / **documentId**                              |
| `tokens`（`project.ts` のフィールドとして）     | プロジェクトごとに別テーマを当てる仕組みは無い                 | （フィールド自体を作らない）                                      |

**アプリ名・ディレクトリ名としての `specification-vault` / `testcase-vault` は正しい語**です。
禁止しているのは、ドメインの概念を指すのに略語を使うことです。

## 画面上の表記

サイドバー見出しとタブタイトルは **「Specifications」「Testcases」**。ブランド名
「SpecificationVault」は画面に出さず、リポジトリと package 側が持ちます
（decisions.md 2026-07-31「画面上のブランド表記」）。

## URL の語彙

| アプリ                 | ルート                                                     |
| ---------------------- | ---------------------------------------------------------- |
| specification-vault    | `/specification/:projectKey/:sequence`（`/flow` サブタブ） |
| testcase-vault         | `/:projectKey/:sequence`（basename `/testcase`）           |
| クロスリンク問い合わせ | `/testcase/by-specification/:documentId`                   |

2 セグメント（`:projectKey` と `:sequence`）を連結したものが documentId そのものです。
`by-specification` は小文字で、projectKey は必ず大文字なので衝突しません。

## 更新のしかた

この辞書は**直接編集しません**。語を追加・変更したくなったら:

1. `specificationvault-domain-model` の台帳にホットスポットとして立てる
2. ユーザーの決定を得る
3. 決定後、この辞書と `CLAUDE.md` 第2章を同じ内容で更新する

`packages/domain` の型名を変えるときは、**この辞書の更新を同じ変更に含めてください**
（片方だけ動くと、次に読む人がどちらを信じるか判断できなくなります）。
