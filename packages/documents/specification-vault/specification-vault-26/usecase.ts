import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-26",
    title: "手動確認履歴と進捗表示",
    description: "手動確認を履歴へ記録し、チェック済みシナリオから一覧の進捗を導出する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "確認状況を振り返る利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "シナリオを確認して履歴タブを開く",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "確認時刻・範囲・ステップ結果と一覧進捗を見る",
      },
      {
        id: "n4",
        type: "end",
        label: "完了",
        x: 3,
        y: 0,
        description:
          "履歴とcheckedIdsはReactメモリ内だけで、再読込すると初期データへ戻る。確認解除は新しい履歴を作らない。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
