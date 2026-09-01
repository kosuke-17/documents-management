import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-30",
    title: "TestCaseオンボーディング",
    description:
      "TestCase Vault固有の操作点を段階的に案内し、設定からツアーを再実行できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "TestCase Vaultを初めて使う利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "オンボーディングツアーを開始する",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "プロジェクト・検索・一覧・新規作成・再実行方法を理解する",
      },
      {
        id: "n4",
        type: "end",
        label: "境界確認",
        x: 3,
        y: 0,
        description:
          "ツアー実行機構と保存処理は共有onboarding packageに依存し、この機能ではTestCase固有の手順と接続だけを扱う。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
