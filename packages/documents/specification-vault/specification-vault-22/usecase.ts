import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-22",
    title: "テストケース検索",
    description:
      "選択中プロジェクトのテストケースを、タイトルまたはタグの部分一致でセッション内検索する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "目的のテストケースを探す利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "検索語を入力して候補を絞る",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "一致するケースだけを一覧で確認する",
      },
      {
        id: "n4",
        type: "end",
        label: "完了",
        x: 3,
        y: 0,
        description: "現行検索は大小文字を正規化せず、タイトルとタグの部分一致である。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
