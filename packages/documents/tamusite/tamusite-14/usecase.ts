export const usecases = [
  {
    id: "uc1",
    title: "ステージ選択フロー",
    description:
      "ユーザーがワールドマップを開き、クリア済みまたは現在地のステージを選んで詳細ページへ進む基本フロー",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "ユーザーがワールドマップ画面を開く",
      },
      {
        id: "n2",
        type: "screen",
        label: "ワールドマップ",
        x: 1,
        y: 0,
        description:
          "WORLD 1のタイトルとステージ一覧（Stage 1-1〜1-5）が表示される。プレイヤーアイコンは現在ステージの上でバウンスする",
      },
      {
        id: "n3",
        type: "decision",
        label: "ステージ選択",
        x: 2,
        y: 0,
        description: "ユーザーがステージアイコンをクリック・タップする",
      },
      {
        id: "n4",
        type: "screen",
        label: "ステージ詳細",
        x: 3,
        y: 0,
        description: "選択したステージの詳細ページへ移動する",
        url: "/world-map/:stageId",
      },
      {
        id: "n5",
        type: "end",
        label: "完了",
        x: 4,
        y: 0,
        description: "ステージ詳細ページへ遷移完了",
      },
      {
        id: "n6",
        type: "screen",
        label: "操作不可",
        x: 3,
        y: 1,
        description: "ロック中のステージはクリックしても何も起こらない",
      },
    ],
    edges: [
      {
        id: "e1",
        from: "n1",
        to: "n2",
        label: "",
      },
      {
        id: "e2",
        from: "n2",
        to: "n3",
        label: "ステージをタップ",
      },
      {
        id: "e3",
        from: "n3",
        to: "n4",
        label: "クリア済み・現在地",
      },
      {
        id: "e4",
        from: "n4",
        to: "n5",
        label: "",
      },
      {
        id: "e5",
        from: "n3",
        to: "n6",
        label: "ロック中",
      },
    ],
  },
];
