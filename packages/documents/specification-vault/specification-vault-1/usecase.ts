import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specification-vault-1",
    title: "統合Webアプリ基盤",
    description:
      "単一のWebアプリを起動し、現在のpathnameに応じてSpecificationAppまたはTestCaseAppを表示する。",
    nodes: [
      {
        id: "start",
        type: "start",
        label: "Webアプリ起動",
        x: 0,
        y: 0,
        description: "specification-vaultの単一エントリーポイントを起動する",
        url: "/",
      },
      {
        id: "mount",
        type: "screen",
        label: "React mount",
        x: 1,
        y: 0,
        description: "root要素へmountし、BrowserRouter内でAppRouterを描画する",
        url: "/",
      },
      {
        id: "route",
        type: "decision",
        label: "pathname判定",
        x: 2,
        y: 0,
        description: "pathnameが/testcaseまたは/testcase/配下かを判定する",
      },
      {
        id: "specification",
        type: "screen",
        label: "SpecificationApp",
        x: 3,
        y: 0,
        description: "/testcase系以外ではSpecificationAppを表示する",
        url: "/specification/:projectKey/:sequence",
      },
      {
        id: "testcase",
        type: "screen",
        label: "TestCaseApp",
        x: 3,
        y: 1,
        description: "/testcaseとその配下ではTestCaseAppを表示する",
        url: "/testcase/:projectKey/:sequence",
      },
      {
        id: "end",
        type: "end",
        label: "対象アプリ表示",
        x: 4,
        y: 0,
        description: "判定されたアプリの画面を同じWebアプリ内で利用できる",
      },
    ],
    edges: [
      { id: "e1", from: "start", to: "mount", label: "起動" },
      { id: "e2", from: "mount", to: "route", label: "pathname取得" },
      { id: "e3", from: "route", to: "testcase", label: "/testcase系" },
      { id: "e4", from: "route", to: "specification", label: "それ以外" },
      { id: "e5", from: "specification", to: "end", label: "表示" },
      { id: "e6", from: "testcase", to: "end", label: "表示" },
    ],
  },
];
