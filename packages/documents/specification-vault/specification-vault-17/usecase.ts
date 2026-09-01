import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specification-vault-17",
    title: "Specificationモバイル一覧・詳細切替",
    description: "Specificationモバイル一覧・詳細切替の主要経路と制約を確認する。",
    nodes: [
      {
        id: "start",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "Specificationモバイル一覧・詳細切替を開始する",
      },
      {
        id: "judge",
        type: "decision",
        label: "条件判定",
        x: 1,
        y: 0,
        description: "768px未満では未選択時に一覧だけ選択時に詳細だけを表示する",
      },
      {
        id: "primary",
        type: "screen",
        label: "主要経路",
        x: 2,
        y: 0,
        description: "モバイル詳細の戻る操作でトップへ遷移し一覧へ戻る",
      },
      {
        id: "constraint",
        type: "error",
        label: "制約確認",
        x: 2,
        y: 1,
        description: "window.innerWidth依存でSSRを対象としない",
      },
      { id: "end", type: "end", label: "確認完了", x: 3, y: 0, description: "利用結果を確認する" },
    ],
    edges: [
      { id: "e1", from: "start", to: "judge", label: "開始" },
      { id: "e2", from: "judge", to: "primary", label: "通常" },
      { id: "e3", from: "judge", to: "constraint", label: "制約" },
      { id: "e4", from: "primary", to: "end", label: "完了" },
      { id: "e5", from: "constraint", to: "end", label: "記録" },
    ],
  },
];
