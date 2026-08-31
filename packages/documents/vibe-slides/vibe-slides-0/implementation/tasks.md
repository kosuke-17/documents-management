# タスク分割: Vibe Slides 開発環境の初期構築

- Feature: `vibe-slides-0`
- Status: 完了

## 実行フロー

```mermaid
flowchart LR
  T1[現状調査] --> T2[Version固定]
  T2 --> T3[Workspace構築]
  T3 --> T4[共通command]
  T4 --> T5[環境変数とignore]
  T5 --> T6[README]
  T6 --> T7[Clean検証]
```

この図は、既存資産を確認してから開発基盤を変更し、最後に新規環境相当の検証を行う順序を示す。依存installを先に走らせてlockfileを意図せず更新しない。

## タスク一覧

| Task ID           | traces                                          | タスク                                                     | 成果物                                                | depends-on       | 状態 |
| ----------------- | ----------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------- | ---------------- | ---- |
| `VIBE-00-TASK-01` | `VIBE-00-REQ-01`                                | rootとarchive、Node/pnpm、既存command、dirty差分を調査する | baseline調査記録                                      | なし             | 完了 |
| `VIBE-00-TASK-02` | `VIBE-00-REQ-02`                                | Next.js対応範囲に合わせNodeとpnpmを固定する                | `.node-version`, `package.json`, lockfile             | TASK-01          | 完了 |
| `VIBE-00-TASK-03` | `VIBE-00-REQ-01`                                | pnpm workspace、Nx、Next.js appの最小構成を作る            | `pnpm-workspace.yaml`, `nx.json`, `apps/vibe-slides/` | TASK-02          | 完了 |
| `VIBE-00-TASK-04` | `VIBE-00-REQ-03` `VIBE-00-REQ-04`               | dev・typecheck・lint・test・build commandを統一する        | root scriptsとNx targets                              | TASK-03          | 完了 |
| `VIBE-00-TASK-05` | `VIBE-00-REQ-05`                                | 環境変数schema、`.env.example`、ignore規則を追加する       | env validationと`.gitignore`                          | TASK-03          | 完了 |
| `VIBE-00-TASK-06` | `VIBE-00-REQ-06`                                | setupとtroubleshootingをREADMEへ記載する                   | `README.md`                                           | TASK-04, TASK-05 | 完了 |
| `VIBE-00-TASK-07` | `VIBE-00-TC-01` `VIBE-00-TC-02` `VIBE-00-TC-03` | installとdev起動をNode 24.20.0環境で検証する               | `VIBE-00-VER-01`, `VIBE-00-VER-03`                    | TASK-06          | 完了 |
| `VIBE-00-TASK-08` | `VIBE-00-TC-04`                                 | typecheck・lint・test・buildを実行する                     | `VIBE-00-VER-02`                                      | TASK-07          | 完了 |
| `VIBE-00-TASK-09` | `VIBE-00-TC-05` `VIBE-00-TC-06`                 | 環境変数不足と秘密情報ignoreを検証する                     | `VIBE-00-VER-04`, `VIBE-00-VER-05`                    | TASK-05          | 完了 |
| `VIBE-00-TASK-10` | `VIBE-00-TC-07`                                 | README手順と実行結果を文書へ反映する                       | `testcase.md`の実行結果                               | TASK-08, TASK-09 | 完了 |

## 運用ルール

- installがpackageやlockfileを更新した場合、意図した変更か必ず差分確認する。
- 既存の未コミット変更を初期化やformatで巻き込まない。
- 未実行の検証を完了扱いにしない。
