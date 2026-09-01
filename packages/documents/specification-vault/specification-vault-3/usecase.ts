import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-03",
    title: "共有デザインシステム接続",
    description:
      "SpecificationとTestCaseを単一のライトグラスデザインシステムへ接続し、見た目と意味色の正を共有する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "共有tokens",
        x: 0,
        y: 0,
        description: "共有デザインシステム接続を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "theme・preset",
        x: 1,
        y: 0,
        description: "theme・presetを処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "アプリUI",
        x: 2,
        y: 0,
        description: "アプリUIを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "統一表示",
        x: 3,
        y: 0,
        description: "共有デザインシステム接続を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
