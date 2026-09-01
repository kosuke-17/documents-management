# Test Plan: 仕様書正準ディープリンク

- Status: 未実行
- Recorded: 2026-09-01

## 対応関係

```mermaid
flowchart LR
  R1["SPECVAULT-09-REQ-01"] --> T1["SPECVAULT-09-TC-01"]
  T1 --> V1["未実行"]
  R2["SPECVAULT-09-REQ-02"] --> T2["SPECVAULT-09-TC-02"]
  T2 --> V2["未実行"]
  R3["SPECVAULT-09-REQ-03"] --> T3["SPECVAULT-09-TC-03"]
  T3 --> V3["未実行"]
  R4["SPECVAULT-09-REQ-04"] --> T4["SPECVAULT-09-TC-04"]
  T4 --> V4["未実行"]
```

この図は各Requirementを対応Test Caseで確認し、現在は全結果が未実行であることを示す。実行後は結果、コマンドまたは操作、日付、残存リスクを追記する。

## 実行予定

| Test ID              | 検証層                               | 状態   | 結果・根拠 |
| -------------------- | ------------------------------------ | ------ | ---------- |
| `SPECVAULT-09-TC-01` | unit / integration / browserから選択 | 未実行 | 未記録     |
| `SPECVAULT-09-TC-02` | unit / integration / browserから選択 | 未実行 | 未記録     |
| `SPECVAULT-09-TC-03` | unit / integration / browserから選択 | 未実行 | 未記録     |
| `SPECVAULT-09-TC-04` | unit / integration / browserから選択 | 未実行 | 未記録     |

## 残存リスク

Specification側の不明文書はトップへredirectされ、要求対象を明示するnot-foundは未実装。

## 横断検証結果

2026-09-01に全32機能を対象として実行した。

- `pnpm documents:check`: 成功（65機能ドキュメント）
- 対象成果物の`vp check`: 成功（385ファイル、32個の`usecase.ts`）
- 必須12成果物・Mermaid・ID・更新日・trace検証: 成功（32機能、224工程Markdown）
- `pnpm typecheck`: 成功
- `pnpm test`: 成功（1ファイル、24テスト）
- `pnpm build`: 成功（2000 modules transformed）
- UI操作テスト: 未実行

ビルド成果物は約650.78 kBで、500 kBを超えるchunk警告が残る。機械検証の成功をUI受け入れ成功の代替にはしない。
