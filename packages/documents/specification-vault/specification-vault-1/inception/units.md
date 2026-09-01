# 実装ユニット: 統合Webアプリ基盤

```mermaid
flowchart TD
  U1[UNIT-01 bootstrap] --> U2[UNIT-02 pathname dispatch]
  U1 --> U3[UNIT-03 文書化と検証]
  U2 --> U3
```

この図は、Reactの起動境界を先に成立させ、その上でpathnameによるアプリ振り分けを行い、両方の実装根拠を文書と検証へ接続する依存順を示す。

| Unit ID                | traces                                       | 責務                                                        | 主な実装                                                                         | 状態     |
| ---------------------- | -------------------------------------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------- | -------- |
| `SPECVAULT-01-UNIT-01` | `SPECVAULT-01-REQ-01` `SPECVAULT-01-REQ-04`  | React root、BrowserRouter、単一アプリの起動スクリプトを担う | `apps/specification-vault/src/main.tsx`, `apps/specification-vault/package.json` | 実装済み |
| `SPECVAULT-01-UNIT-02` | `SPECVAULT-01-REQ-02` `SPECVAULT-01-REQ-03`  | pathnameからTestCaseAppまたはSpecificationAppを選択する     | `apps/specification-vault/src/AppRouter.tsx`                                     | 実装済み |
| `SPECVAULT-01-UNIT-03` | `SPECVAULT-01-REQ-01`〜`SPECVAULT-01-REQ-04` | 機能境界、設計、テスト計画、traceを整合させる               | 本機能ディレクトリ                                                               | 承認済み |

## 実装境界

- `UNIT-01`はDOMへのmountとRouterコンテキスト、開発・ビルド・プレビューの入口だけを扱う。
- `UNIT-02`はpathnameによるトップレベルdispatchだけを扱い、各アプリ内部のルーティングや機能は扱わない。
- `UNIT-03`は文書成果物の更新と検証記録だけを扱い、アプリコードを変更しない。
