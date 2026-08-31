# 要件: AI-DLC成果物とプロダクト文書の統合可視化

```mermaid
flowchart TD
  F[機能] --> R[要件]
  R --> A[受入れ確認]
  A --> V[検証結果]
  V --> T[traceability]
```

この図は、機能を実装するだけでなく、要件ごとに受入れ確認と検証結果を結び付けることを示す。traceabilityは、このつながりが切れていないかを機械的に確認するために使う。

## 機能

| Feature ID        | 機能                             | depends-on        |
| ----------------- | -------------------------------- | ----------------- |
| `CASE-01-FEAT-01` | 機能ドキュメントの発見と読み込み | —                 |
| `CASE-01-FEAT-02` | 4つの正本ファイルの可視化        | `CASE-01-FEAT-01` |
| `CASE-01-FEAT-03` | AI-DLC成果物の可視化と検証       | `CASE-01-FEAT-01` |
| `CASE-01-FEAT-04` | AI-DLC成果物を生成する運用フロー | `CASE-01-FEAT-01` |

## 要件一覧

| ID               | Feature ID        | 要件                                                                                                                             | 種別   | 優先度 | 根拠                       | 受入れの確認方法                 |
| ---------------- | ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------ | ------ | -------------------------- | -------------------------------- |
| `CASE-01-REQ-01` | `CASE-01-FEAT-01` | `packages/documents/<product>/<product>-<number>/` を機能単位の入力境界として扱う                                                | 機能   | 必須   | ユーザー指示               | 代表ディレクトリを読み込むテスト |
| `CASE-01-REQ-02` | `CASE-01-FEAT-01` | product名・機能番号・必須ファイルの欠落と重複を検出する                                                                          | 品質   | 必須   | documentId規約             | 検証スクリプトの異常系テスト     |
| `CASE-01-REQ-03` | `CASE-01-FEAT-02` | `specification.md` を仕様書としてMarkdown表示する                                                                                | 機能   | 必須   | ユーザー指示               | UI確認・コンポーネントテスト     |
| `CASE-01-REQ-04` | `CASE-01-FEAT-02` | `gherkin.md` を受け入れ条件として構文ハイライト付きで表示する                                                                    | 機能   | 必須   | ユーザー指示               | UI確認・代表Gherkin              |
| `CASE-01-REQ-05` | `CASE-01-FEAT-02` | `testcase.md` をテストケースとして表示する                                                                                       | 機能   | 必須   | ユーザー指示               | UI確認                           |
| `CASE-01-REQ-06` | `CASE-01-FEAT-02` | `usecase.ts` を既存フロー表示へ接続する                                                                                          | 機能   | 必須   | ユーザー指示・既存FlowView | 型チェック・UI確認               |
| `CASE-01-REQ-07` | `CASE-01-FEAT-03` | `inception/` と `construction/` の核成果物を同じ機能画面から参照できる                                                           | 機能   | 必須   | AI-DLC規約                 | 代表成果物の表示確認             |
| `CASE-01-REQ-08` | `CASE-01-FEAT-03` | `traceability.generated.json` の存在・JSON形式・ID参照を検証できる                                                               | 品質   | 必須   | AI-DLC規約                 | 検証スクリプト・異常系テスト     |
| `CASE-01-REQ-09` | `CASE-01-FEAT-04` | AIが企画から実装・検証まで生成した成果物を対象機能ディレクトリへ保存する運用規約を提供する                                       | 運用   | 必須   | ユーザー指示               | Skill・README・出力例の確認      |
| `CASE-01-REQ-10` | `CASE-01-FEAT-02` | 既存のTypeScript仕様書・テストケースと既存URLの動作を維持する                                                                    | 互換性 | 必須   | 既存アプリ                 | 既存ビルド・ID検証・URL回帰      |
| `CASE-01-REQ-11` | `CASE-01-FEAT-04` | AI-DLCの `inception/*.md` と `construction/*.md` に、本文の構造・関係・手順を説明するMermaid図を少なくとも1つ含める              | 表現   | 必須   | ユーザー追加指示           | Markdown検証・生成例の確認       |
| `CASE-01-REQ-12` | `CASE-01-FEAT-01` | 既存の仕様書17件を、仕様の `documentId` に対応する機能ディレクトリへ移行し、仕様本文・Gherkin・ユースケースを4ファイルへ分割する | 移行   | 必須   | ユーザー指示               | 移行件数・ID・内容比較           |
| `CASE-01-REQ-13` | `CASE-01-FEAT-01` | 既存テストケース15件を、`specificationId` で対応する仕様機能の `testcase.md` に統合する                                          | 移行   | 必須   | ユーザー指示               | 対応関係・内容比較               |

## 互換性・制約

- 既存の `apps/specification-vault/specifications/` と `apps/specification-vault/testcases/` は当面読み込み元として残す。
- 新しい機能文書が存在しない既存Specificationは、現在のTypeScriptデータをフォールバック表示する。
- 生成された文書の相対パスは機能ディレクトリを基準に解決する。
- IDとtraceの正本はMarkdown成果物とし、JSONは生成物として手編集しない。
- AI-DLC MarkdownのMermaidコードは ```mermaid コードブロックで記載し、本文の説明と対応していなければならない。4つの主ファイルにはMermaidを要求しない。
- 既存TypeScriptの仕様本文に含まれるGherkinは `gherkin.md` へ分離し、`usecases` は `usecase.ts` へ移す。
- 仕様とテストの連番が異なる場合、仕様の `<product>-<number>` をディレクトリ名に採用し、テストは `specificationId` で紐付ける。

## 受入れ可能な失敗

- 未完成のAI-DLC成果物は、エラーでアプリ全体を停止せず、未完了状態として表示する。
- 不正な機能ディレクトリは一覧から除外せず、検証エラーとして利用者に提示する。

## 未決事項と判断者

- 補助資料の表示形式とtraceabilityの可視化粒度は設計Gateで決める。
- 既存TypeScriptデータとMarkdownの内容が異なる場合の優先順位は設計Gateで決める。
