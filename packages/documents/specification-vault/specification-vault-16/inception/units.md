# 実装ユニット: フロー接続のセッション編集

```mermaid
flowchart LR
  U1[UNIT-01 制御] --> U2[UNIT-02 表示]
  U1 --> U3[UNIT-03 検証]
  U2 --> U3
```

## 図の読み方

左から右へ読む。機能開始から主要要件へ進み、通常経路と代替・制約を確認して利用結果へ合流する。

| Unit ID                | traces                                                                                  | 責務          | 実装                                                        | 状態       |
| ---------------------- | --------------------------------------------------------------------------------------- | ------------- | ----------------------------------------------------------- | ---------- |
| `SPECVAULT-16-UNIT-01` | `SPECVAULT-16-REQ-01` `SPECVAULT-16-REQ-02` `SPECVAULT-16-REQ-03` `SPECVAULT-16-REQ-04` | 状態と制御    | `apps/specification-vault/src/features/flow/FlowCanvas.tsx` | 実装済み   |
| `SPECVAULT-16-UNIT-02` | `SPECVAULT-16-REQ-01` `SPECVAULT-16-REQ-02` `SPECVAULT-16-REQ-03` `SPECVAULT-16-REQ-04` | 表示と操作    | `apps/specification-vault/src/features/flow/FlowView.tsx`   | 実装済み   |
| `SPECVAULT-16-UNIT-03` | `SPECVAULT-16-REQ-01` `SPECVAULT-16-REQ-02` `SPECVAULT-16-REQ-03` `SPECVAULT-16-REQ-04` | traceと受入れ | 本機能文書                                                  | 文書化済み |
