import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-06",
    title: "プロジェクト別仕様書一覧",
    description:
      "選択中ProjectのSpecificationだけを一覧表示し、目的の仕様書を選択できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "Project選択",
        x: 0,
        y: 0,
        description: "プロジェクト別仕様書一覧を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "project絞込",
        x: 1,
        y: 0,
        description: "project絞込を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "仕様書一覧",
        x: 2,
        y: 0,
        description: "仕様書一覧を処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "仕様書選択",
        x: 3,
        y: 0,
        description: "プロジェクト別仕様書一覧を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
