---
name: ai-dlc
description: プロダクト機能を企画から実装・検証まで進め、成果物を packages/documents/<product>/<product>-<number>/ に保存する。
---

# AI-DLC for SpecificationVault

既存プロダクトの変更は、企画・要件・設計・実装・検証を小さな成果物として積み上げる。
成果物のルートは `aidlc-docs/` ではなく、必ず次の機能ディレクトリにする。

`packages/documents/<product>/<product>-<number>/`

## 必須ファイル

- `specification.md`
- `gherkin.md`
- `testcase.md`
- `usecase.ts`
- `inception/intent.md`
- `inception/requirements.md`
- `inception/user-stories.md`
- `inception/units.md`
- `construction/design.md`
- `construction/test-plan.md`
- `construction/decisions.md`
- `traceability.generated.json`

生成する `inception/*.md` と `construction/*.md` には、本文の構造・関係・手順を説明する `mermaid` コードブロックと、その図の読み方を記載する。4つの主ファイルにはMermaidを要求しない。

## 実行順

1. 既存規約、実装、テストを調査する。
2. `inception` で課題・要件・ストーリー・実装ユニットを定義する。
3. `construction` で設計・テスト計画・判断を定義する。
4. 承認済みユニットだけを実装する。
5. `pnpm documents:check`、型チェック、ビルド、テストを実行する。
6. traceabilityを生成・検証し、結果を `test-plan.md` に記録する。

人の承認が必要な判断を勝手に確定しない。承認済みの変更でも、実装できなかった検証と残るリスクを記録する。
