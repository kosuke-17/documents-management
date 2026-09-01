import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-11",
    title: "関連ドキュメントタブ閲覧",
    description:
      "同一feature bundleの仕様・Gherkin・TestCase・AI-DLC成果物をタブで切り替えて参照できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "FeatureDocument",
        x: 0,
        y: 0,
        description: "関連ドキュメントタブ閲覧を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "関連文書選択",
        x: 1,
        y: 0,
        description: "関連文書選択を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "文書renderer",
        x: 2,
        y: 0,
        description: "文書rendererを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "不足・追跡確認",
        x: 3,
        y: 0,
        description: "関連ドキュメントタブ閲覧を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
