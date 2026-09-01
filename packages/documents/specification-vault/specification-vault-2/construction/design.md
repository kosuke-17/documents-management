# Design: 文書ID・共通ドメイン契約

## 責務

SpecificationとTestCaseが同じ文書ID規則とドメイン型を使い、識別子の解釈差や型の重複を防ぐ。

## 現行実装の根拠

- `packages/domain/src/documentId.ts`
- `packages/domain/src/index.ts`
- `packages/domain/src/specification.ts`
- `packages/domain/src/testcase.ts`
- `apps/specification-vault/src/types.ts`

## データと制御の流れ

```mermaid
flowchart LR
  A["文書データ"] --> B["domain契約"]
  B --> C["ID検証"]
  C --> D["安全な参照"]
```

この図は「文書データ」を入力として「安全な参照」へ至る責務の流れを左から右へ示す。各矢印は後段が前段の成立を前提にすることを表す。

## 境界

- 入力: 文書データ
- 主要処理: domain契約、ID検証
- 出力: 安全な参照
- 失敗は空値へ黙って変換せず、利用者または検証コードが識別できる形にする。
