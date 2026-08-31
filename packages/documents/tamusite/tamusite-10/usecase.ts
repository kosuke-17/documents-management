export const usecases = [
  {
    id: "uc1",
    title: "プロフィールスライドの閲覧",
    description: "",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "",
      },
      {
        id: "n2",
        type: "end",
        label: "完了",
        x: 1,
        y: 0,
        description: "",
      },
    ],
    edges: [
      {
        id: "e1",
        from: "n1",
        to: "n2",
        label: "",
      },
    ],
  },
  {
    id: "uc2",
    title: "AIエージェントへの質問",
    description: "",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "",
      },
      {
        id: "n2",
        type: "end",
        label: "完了",
        x: 1,
        y: 0,
        description: "",
      },
    ],
    edges: [
      {
        id: "e1",
        from: "n1",
        to: "n2",
        label: "",
      },
    ],
  },
];
