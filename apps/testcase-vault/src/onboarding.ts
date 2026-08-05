import type { TourStep } from "@specificationvault/onboarding";

/** testcase-vault のオンボーディングツアー定義。内容を変えたら storageKey の版を上げる。 */
export const TESTCASE_TOUR_KEY = "testcase-vault:onboarding:v1";

export const testcaseTourSteps: TourStep[] = [
  {
    title: "Testcases へようこそ 👋",
    body: "仕様から起こしたテストケースを管理・実行するツールです。主な使い方を 1 分でご案内します。",
  },
  {
    target: '[data-tour="project"]',
    title: "プロジェクトを選ぶ",
    body: "表示するプロジェクトを切り替えます。一覧には選択中プロジェクトのテストケースだけが並びます。",
    placement: "right",
  },
  {
    target: '[data-tour="search"]',
    title: "テストケースを検索",
    body: "タイトルやタグで絞り込めます。先頭に # を付けるとタグ検索になります。",
    placement: "right",
  },
  {
    target: '[data-tour="list"]',
    title: "テストケースを開く",
    body: "カードを選ぶと Gherkin シナリオが開きます。各シナリオをチェックすると実行結果として記録されます。",
    placement: "right",
  },
  {
    target: '[data-tour="new"]',
    title: "新規テストケース",
    body: "ここから新しいテストケースを追加できます（ショートカット: N）。",
    placement: "top",
  },
  {
    target: '[data-tour="settings"]',
    title: "ツアーはいつでも再生",
    body: "この『設定』からオンボーディングツアーをもう一度再生できます。",
    placement: "right",
  },
];
