import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-27",
    title: "新規テストケースのセッション作成",
    description: "選択プロジェクトに最小Gherkinテンプレートのテストケースをセッション内追加する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "新しい受け入れ条件を書く利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "新規テストケースを作成する",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "テンプレート入りの詳細画面をすぐ編集する",
      },
      {
        id: "n4",
        type: "end",
        label: "完了",
        x: 3,
        y: 0,
        description:
          "作成物は再読込で消える。暫定IDはSpecification側の採番済み番号を参照できず、ファイル保存時に正式採番が必要である。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
