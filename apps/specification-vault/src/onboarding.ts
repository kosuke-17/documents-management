import type { TourStep } from "@specificationvault/onboarding";

/** specification-vault のオンボーディングツアー定義。内容を変えたら storageKey の版を上げる。 */
export const SPECIFICATION_TOUR_KEY = "specification-vault:onboarding:v1";

export const specificationTourSteps: TourStep[] = [
  {
    title: "Specifications へようこそ 👋",
    body: "プロジェクトの仕様書を素早く探して読むためのツールです。主な使い方を 1 分でご案内します。",
  },
  {
    target: '[data-tour="project"]',
    title: "プロジェクトを選ぶ",
    body: "表示するプロジェクトを切り替えます。一覧には選択中プロジェクトの仕様書だけが並びます。",
    placement: "right",
  },
  {
    target: '[data-tour="search"]',
    title: "仕様書を検索",
    body: "タイトル・カテゴリ・タグで絞り込めます。先頭に # を付けるとタグ検索になります。",
    placement: "right",
  },
  {
    target: '[data-tour="list"]',
    title: "仕様書を開く",
    body: "カードを選ぶと右側に詳細が開きます。Markdown 本文とフロー図を切り替えて閲覧できます。",
    placement: "right",
  },
  {
    target: '[data-tour="settings"]',
    title: "ツアーはいつでも再生",
    body: "この『設定』からオンボーディングツアーをもう一度再生できます。",
    placement: "right",
  },
];
