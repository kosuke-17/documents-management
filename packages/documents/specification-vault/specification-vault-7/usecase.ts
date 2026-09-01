import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-07",
    title: "仕様書テキスト検索",
    description:
      "タイトル・カテゴリ・タグから仕様書を即時に絞り込み、実装着手前の探索時間を短縮する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "検索入力",
        x: 0,
        y: 0,
        description: "仕様書テキスト検索を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "query正規化",
        x: 1,
        y: 0,
        description: "query正規化を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "属性照合",
        x: 2,
        y: 0,
        description: "属性照合を処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "候補一覧",
        x: 3,
        y: 0,
        description: "仕様書テキスト検索を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
