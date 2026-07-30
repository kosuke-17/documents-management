import { describe, expect, it } from "vite-plus/test";
import {
  assertUniqueDocumentIds,
  formatDocumentId,
  isDocumentId,
  nextSequence,
  parseDocumentId,
} from "./documentId";
import { projectKeyOf } from "./project";

describe("projectKeyOf", () => {
  it("id を大文字化して導出する", () => {
    expect(projectKeyOf({ id: "tamusite" })).toBe("TAMUSITE");
    expect(projectKeyOf({ id: "okamu-agent" })).toBe("OKAMU-AGENT");
  });

  it("key の明示指定が優先される", () => {
    expect(projectKeyOf({ id: "okamu-agent", key: "OKAMU" })).toBe("OKAMU");
  });
});

describe("formatDocumentId", () => {
  it("projectKey と連番を連結する", () => {
    expect(formatDocumentId("TAMUSITE", 1)).toBe("TAMUSITE-1");
    expect(formatDocumentId("OKAMU-AGENT", 28)).toBe("OKAMU-AGENT-28");
  });

  it("不正な projectKey / 連番を拒否する", () => {
    expect(() => formatDocumentId("tamusite", 1)).toThrow(/不正な projectKey/);
    expect(() => formatDocumentId("TAMUSITE", 0)).toThrow(/不正な連番/);
    expect(() => formatDocumentId("TAMUSITE", 1.5)).toThrow(/不正な連番/);
  });
});

describe("parseDocumentId", () => {
  it("最後のハイフンで分割する", () => {
    expect(parseDocumentId("TAMUSITE-1")).toEqual({ projectKey: "TAMUSITE", sequence: 1 });
    expect(parseDocumentId("TAMUSITE-28")).toEqual({ projectKey: "TAMUSITE", sequence: 28 });
  });

  it("ハイフンを含む projectKey を正しく割る（旧 slice 実装の脆さの回帰確認）", () => {
    // 旧実装 id.slice(projectId.length + 1) は呼び出し側が projectId を知る必要があった
    expect(parseDocumentId("OKAMU-AGENT-3")).toEqual({ projectKey: "OKAMU-AGENT", sequence: 3 });
  });

  it.each([
    ["TAMUSITE", "連番なし"],
    ["TAMUSITE-", "連番が空"],
    ["-1", "キーが空"],
    ["tamusite-1", "小文字"],
    ["TAMUSITE-01", "先頭ゼロ"],
    ["TAMUSITE-0", "0 始まり"],
    ["TAMUSITE-1a", "数値でない"],
    ["1TAMUSITE-1", "キーが数字始まり"],
    ["okamu-chat-001", "旧採番形式（実データに存在した壊れた値）"],
  ])("不正形式 %s（%s）は null", (bad) => {
    expect(parseDocumentId(bad)).toBeNull();
    expect(isDocumentId(bad)).toBe(false);
  });
});

describe("nextSequence", () => {
  it("空なら 1 から始まる", () => {
    expect(nextSequence("TAMUSITE", [])).toBe(1);
  });

  it("SPECIFICATION と TESTCASE が同一番号空間を共有する", () => {
    expect(nextSequence("TAMUSITE", ["TAMUSITE-1", "TAMUSITE-2"])).toBe(3);
  });

  it("他 project の番号は無視する", () => {
    expect(nextSequence("TAMUSITE", ["TAMUSITE-1", "OKAMU-AGENT-9"])).toBe(2);
    expect(nextSequence("OKAMU-AGENT", ["TAMUSITE-5"])).toBe(1);
  });

  it("欠番があっても最大値+1（番号を再利用しない）", () => {
    expect(nextSequence("TAMUSITE", ["TAMUSITE-1", "TAMUSITE-7"])).toBe(8);
  });
});

describe("assertUniqueDocumentIds", () => {
  it("一意で形式が正しければ通る", () => {
    expect(() =>
      assertUniqueDocumentIds([
        { documentId: "TAMUSITE-1", documentType: "SPECIFICATION" },
        { documentId: "TAMUSITE-2", documentType: "TESTCASE" },
        { documentId: "OKAMU-AGENT-1", documentType: "SPECIFICATION" },
      ]),
    ).not.toThrow();
  });

  it("重複を検出する", () => {
    expect(() =>
      assertUniqueDocumentIds([
        { documentId: "TAMUSITE-1", documentType: "SPECIFICATION" },
        { documentId: "TAMUSITE-1", documentType: "TESTCASE" },
      ]),
    ).toThrow(/が \[0\] と重複/);
  });

  it("未設定を検出する", () => {
    expect(() => assertUniqueDocumentIds([{ documentId: "", documentType: "TESTCASE" }])).toThrow(
      /documentId が未設定/,
    );
  });

  it("形式不正を検出する", () => {
    expect(() =>
      assertUniqueDocumentIds([{ documentId: "okamu-chat-001", documentType: "TESTCASE" }]),
    ).toThrow(/形式が不正/);
  });

  it("複数の問題をまとめて報告する", () => {
    try {
      assertUniqueDocumentIds([
        { documentId: "", documentType: "TESTCASE" },
        { documentId: "bad", documentType: "TESTCASE" },
      ]);
      expect.unreachable("throw されるべき");
    } catch (error) {
      const message = (error as Error).message;
      expect(message).toContain("documentId が未設定");
      expect(message).toContain("形式が不正");
    }
  });
});
