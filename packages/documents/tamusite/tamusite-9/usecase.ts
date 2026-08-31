export const usecases = [
  {
    id: "uc1",
    title: "カテゴリを切り替えてデモを閲覧する",
    description:
      "ユーザーがカテゴリボタンを切り替えながら、各セクションのデザイントークンやUIパーツのデモを確認する基本フロー",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "ユーザーが /design-system にアクセスする",
      },
      {
        id: "n2",
        type: "screen",
        label: "デザインシステム",
        x: 1,
        y: 0,
        description:
          "ページが表示され、Foundationカテゴリのデモが並ぶ。右上にカテゴリ切り替えボタンがある",
      },
      {
        id: "n3",
        type: "decision",
        label: "カテゴリ選択",
        x: 2,
        y: 0,
        description: "Foundation / Components / Features のいずれかを選ぶ",
      },
      {
        id: "n4",
        type: "screen",
        label: "Foundationデモ",
        x: 3,
        y: 0,
        description:
          "カラー・タイポグラフィ・スペーシング・影・エフェクト・アニメーションのデモを表示",
      },
      {
        id: "n5",
        type: "screen",
        label: "Componentsデモ",
        x: 3,
        y: 1,
        description:
          "リンク・ツールチップ・カード・ドロップダウン・タブ・コードブロックなどのデモを表示",
      },
      {
        id: "n6",
        type: "screen",
        label: "Featuresデモ",
        x: 3,
        y: 2,
        description: "トップ・ブログ検索・ロードマップのデモを表示",
      },
      {
        id: "n7",
        type: "end",
        label: "閲覧完了",
        x: 4,
        y: 1,
        description: "ユーザーが目的のデモを確認して離脱する",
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
        label: "カテゴリをクリック",
      },
      {
        id: "e3",
        from: "n3",
        to: "n4",
        label: "Foundation",
      },
      {
        id: "e4",
        from: "n3",
        to: "n5",
        label: "Components",
      },
      {
        id: "e5",
        from: "n3",
        to: "n6",
        label: "Features",
      },
      {
        id: "e6",
        from: "n4",
        to: "n7",
        label: "",
      },
      {
        id: "e7",
        from: "n5",
        to: "n7",
        label: "",
      },
      {
        id: "e8",
        from: "n6",
        to: "n7",
        label: "",
      },
    ],
  },
  {
    id: "uc2",
    title: "サイドバーでセクションへジャンプする",
    description:
      "大画面表示時に、ユーザーがサイドバーのリンクをクリックして目的のセクションへ素早く移動する",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "大画面でデザインシステムページを開いている",
      },
      {
        id: "n2",
        type: "screen",
        label: "デザインシステム",
        x: 1,
        y: 0,
        description: "サイドバーに現在のカテゴリのセクション一覧が表示されている",
      },
      {
        id: "n3",
        type: "screen",
        label: "目的セクション",
        x: 2,
        y: 0,
        description: "クリックしたセクションの位置までスクロールし、デモが見える状態になる",
      },
      {
        id: "n4",
        type: "end",
        label: "確認完了",
        x: 3,
        y: 0,
        description: "ユーザーがデモの内容を確認する",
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
        label: "サイドバーの項目をクリック",
      },
      {
        id: "e3",
        from: "n3",
        to: "n4",
        label: "",
      },
    ],
  },
];
