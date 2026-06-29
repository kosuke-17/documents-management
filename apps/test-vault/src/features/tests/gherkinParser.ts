import { kwColor } from "../../constants";

export type ParsedStep = { keyword: string; text: string };

const STEP_RE = /^\s*(Given|When|Then|And|But)\s+(.*)$/;
const HEADER_RE = /^\s*(Scenario Outline:|Scenario:|Background:)\s*(.*)$/;

/** Gherkin テキストから Given/When/Then/And/But ステップを抽出する。 */
export function getSteps(text: string): ParsedStep[] {
  const out: ParsedStep[] = [];
  text.split("\n").forEach((line) => {
    const m = line.match(STEP_RE);
    if (m) out.push({ keyword: m[1], text: m[2] });
  });
  return out;
}

export type ParsedScenario = {
  id: string; // "sc-0", "sc-1" … パース順で安定
  name: string;
  outline: boolean;
  background: ParsedStep[]; // 各シナリオ共通の Background ステップ
  steps: ParsedStep[]; // このシナリオ固有のステップ
};

/**
 * Gherkin テキストをシナリオ単位に分割する。
 * Background のステップは各シナリオの background に共有コピーされる。
 * Scenario Outline は1カードとして扱い、Examples の展開は行わない。
 * Scenario 見出しが1つも無い場合は、全ステップを1シナリオとして返す（フォールバック）。
 */
export function getScenarios(text: string): ParsedScenario[] {
  const lines = text.split("\n");
  const scenarios: ParsedScenario[] = [];
  const background: ParsedStep[] = [];
  let cur: ParsedScenario | null = null;
  let inBackground = false;

  for (const line of lines) {
    const h = line.match(HEADER_RE);
    if (h) {
      const head = h[1];
      const rest = h[2].trim();
      if (head === "Background:") {
        inBackground = true;
        cur = null;
        continue;
      }
      inBackground = false;
      const outline = head === "Scenario Outline:";
      cur = {
        id: `sc-${scenarios.length}`,
        name: rest || `シナリオ ${scenarios.length + 1}`,
        outline,
        background: background.map((s) => ({ ...s })),
        steps: [],
      };
      scenarios.push(cur);
      continue;
    }
    const s = line.match(STEP_RE);
    if (s) {
      const step = { keyword: s[1], text: s[2] };
      if (inBackground) background.push(step);
      else if (cur) cur.steps.push(step);
    }
  }

  // Scenario 見出しが無い場合のフォールバック（loose な手書き Gherkin 等）
  if (scenarios.length === 0) {
    const loose = getSteps(text);
    if (loose.length > 0) {
      const feature = text.match(/^\s*Feature:\s*(.*)$/m);
      scenarios.push({
        id: "sc-0",
        name: feature?.[1]?.trim() || "シナリオ",
        outline: false,
        background: [],
        steps: loose,
      });
    }
  }

  return scenarios;
}

export type HighlightSeg = { text: string; color: string; bold?: boolean; italic?: boolean };
export type HighlightLine = { indent: number; segs: HighlightSeg[] };

const DESC = "#3A3A44";

/** 1行を構文ハイライト用のセグメント列に分解する（プレビュー描画用）。 */
export function highlightLine(line: string): HighlightLine {
  const indent = line.length - line.replace(/^\s+/, "").length;
  const t = line.slice(indent);
  const seg = (
    text: string,
    color: string,
    opt?: { bold?: boolean; italic?: boolean },
  ): HighlightSeg => ({
    text,
    color,
    bold: !!opt?.bold,
    italic: !!opt?.italic,
  });

  if (t === "") return { indent, segs: [] };
  if (t.startsWith("#")) return { indent, segs: [seg(t, "#B0B0B8", { italic: true })] };
  if (t.startsWith("@")) return { indent, segs: [seg(t, "#A06A2E")] };
  if (t.startsWith("|")) return { indent, segs: [seg(t, "#8A8A94")] };

  let m: RegExpMatchArray | null;
  if ((m = t.match(/^(Feature:)(.*)$/))) {
    return { indent, segs: [seg(m[1], "#1A1A22", { bold: true }), seg(m[2], DESC)] };
  }
  if ((m = t.match(/^(Scenario Outline:|Scenario:|Background:|Examples:)(.*)$/))) {
    return { indent, segs: [seg(m[1], "#3F7CA0", { bold: true }), seg(m[2], DESC)] };
  }
  if ((m = t.match(/^(Given|When|Then|And|But)(\s+)(.*)$/))) {
    return { indent, segs: [seg(m[1], kwColor(m[1]), { bold: true }), seg(m[2] + m[3], DESC)] };
  }
  return { indent, segs: [seg(t, DESC)] };
}
