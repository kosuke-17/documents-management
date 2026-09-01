# Units: 共有デザインシステム接続

## 実装ユニット

| Unit ID                | traces                                                            | 内容                                           | depends-on             | 状態   |
| ---------------------- | ----------------------------------------------------------------- | ---------------------------------------------- | ---------------------- | ------ |
| `SPECVAULT-03-UNIT-01` | `SPECVAULT-03-REQ-01` `SPECVAULT-03-REQ-02` `SPECVAULT-03-REQ-03` | 現行契約と境界を固定する                       | なし                   | 未着手 |
| `SPECVAULT-03-UNIT-02` | `SPECVAULT-03-REQ-01` `SPECVAULT-03-REQ-02` `SPECVAULT-03-REQ-03` | 共有デザインシステム接続の振る舞いを成立させる | `SPECVAULT-03-UNIT-01` | 未着手 |
| `SPECVAULT-03-UNIT-03` | `SPECVAULT-03-REQ-01` `SPECVAULT-03-REQ-02` `SPECVAULT-03-REQ-03` | 受け入れ検証と残存リスクを記録する             | `SPECVAULT-03-UNIT-02` | 未着手 |

## 実行順

```mermaid
flowchart LR
  U1["SPECVAULT-03-UNIT-01<br/>境界固定"] --> U2["SPECVAULT-03-UNIT-02<br/>振る舞い成立"]
  U2 --> U3["SPECVAULT-03-UNIT-03<br/>検証記録"]
```

この図は調査と契約固定を先行し、実装確認後に検証記録を残す順序を示す。前Unitが未完了のまま後Unitを完了扱いにしない。
