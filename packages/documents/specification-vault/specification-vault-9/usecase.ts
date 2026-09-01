import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-09",
    title: "仕様書正準ディープリンク",
    description: "documentIdを正準URLへ変換し、仕様書と各タブを直接開いて共有できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "documentId",
        x: 0,
        y: 0,
        description: "仕様書正準ディープリンクを開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "parseDocumentId",
        x: 1,
        y: 0,
        description: "parseDocumentIdを処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "正準URL",
        x: 2,
        y: 0,
        description: "正準URLを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "仕様書・タブ復元",
        x: 3,
        y: 0,
        description: "仕様書正準ディープリンクを完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
