import { useState } from "react";
import type { ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

function parseInline(text: string): ReactNode[] {
  const result: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let key = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > last) result.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith("**")) {
      result.push(
        <strong key={`b-${key++}`} className="font-semibold text-app-text">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      result.push(
        <code
          key={`c-${key++}`}
          className="rounded bg-app-accent-soft px-1 py-0.5 font-mono text-[0.72em] text-app-accent-text"
        >
          {token.slice(1, -1)}
        </code>,
      );
    }
    last = pattern.lastIndex;
  }

  if (last < text.length) result.push(text.slice(last));
  return result;
}

function GherkinLine({ line }: { line: string }) {
  const trimmed = line.trimStart();
  const pad = " ".repeat(line.length - trimmed.length);
  const rules = [
    { words: ["Feature:"], className: "font-bold text-[#E879F9]" },
    {
      words: ["Scenario Outline:", "Scenario:", "Background:"],
      className: "font-bold text-[#38BDF8]",
    },
    { words: ["Examples:"], className: "font-semibold text-[#38BDF8]" },
    {
      words: ["Given ", "When ", "Then ", "And ", "But "],
      className: "font-semibold text-[#4ADE80]",
    },
    { words: ["#"], className: "text-[#6B7280]" },
    { words: ["@"], className: "text-[#FB923C]" },
  ];

  if (trimmed.startsWith("|")) {
    return (
      <span>
        {pad}
        <span className="text-[#94A3B8]">{trimmed}</span>
      </span>
    );
  }

  for (const rule of rules) {
    for (const word of rule.words) {
      if (trimmed.startsWith(word)) {
        return (
          <span>
            {pad}
            <span className={rule.className}>{word}</span>
            <span className="text-[#E2E8F0]">{trimmed.slice(word.length)}</span>
          </span>
        );
      }
    }
  }

  return <span className="text-[#94A3B8]">{line}</span>;
}

/** Markdown 行配列を ReactNode のブロック列へ変換する純粋関数（セクション本体の描画に再利用）。 */
function renderBlocks(lines: string[]): ReactNode[] {
  const blocks: ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("# ")) {
      blocks.push(
        <h1
          key={i}
          className="mb-4 border-b border-app-border pb-3 text-xl font-semibold text-app-text"
        >
          {line.slice(2)}
        </h1>,
      );
    } else if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={i} className="mb-3 mt-8 text-base font-semibold text-app-accent-text">
          {line.slice(3)}
        </h2>,
      );
    } else if (line.startsWith("```")) {
      const lang = line.slice(3).trim().toLowerCase();
      const code: string[] = [];
      i += 1;
      while (i < lines.length && !lines[i].startsWith("```")) {
        code.push(lines[i]);
        i += 1;
      }
      blocks.push(
        lang === "gherkin" ? (
          <div
            key={i}
            className="my-4 overflow-hidden rounded-app-sm border border-[#3B2F6A] bg-[#0F0D1A]"
          >
            <div className="flex items-center gap-2 border-b border-[#3B2F6A] bg-[#1E1B2E] px-3 py-2">
              <span className="rounded-full border border-[#7C3AED66] bg-[#7C3AED33] px-2 py-0.5 font-mono text-[0.62rem] tracking-wide text-[#C4B5FD]">
                gherkin
              </span>
              <span className="font-mono text-[0.62rem] text-[#6B7280]">受け入れ条件</span>
            </div>
            <pre className="overflow-x-auto px-3 py-3 font-mono text-[0.75rem] leading-6">
              {code.map((codeLine, index) => (
                <div key={`${codeLine}-${index}`}>
                  <GherkinLine line={codeLine} />
                </div>
              ))}
            </pre>
          </div>
        ) : (
          <pre
            key={i}
            className="my-3 overflow-x-auto rounded-app-sm border border-app-border bg-app-bg p-3 font-mono text-[0.78rem] leading-6 text-app-accent-text"
          >
            {code.join("\n")}
          </pre>
        ),
      );
    } else if (line.startsWith("| ")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        if (!lines[i].includes("---")) tableLines.push(lines[i]);
        i += 1;
      }
      const rows = tableLines.map((row) =>
        row
          .split("|")
          .filter((cell) => cell.trim())
          .map((cell) => cell.trim()),
      );
      blocks.push(
        <table key={i} className="my-4 w-full border-collapse text-sm">
          <thead>
            <tr>
              {rows[0]?.map((cell) => (
                <th
                  key={cell}
                  className="border border-app-border bg-app-accent-soft px-3 py-2 text-left font-mono text-app-accent-text"
                >
                  {cell}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.slice(1).map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${cell}-${cellIndex}`}
                    className="border border-app-border px-3 py-2 text-app-text"
                  >
                    {parseInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>,
      );
      continue;
    } else if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push(
        <ul key={i} className="my-3 list-disc space-y-1 pl-5 text-sm leading-6 text-app-text">
          {items.map((item) => (
            <li key={item}>{parseInline(item)}</li>
          ))}
        </ul>,
      );
      continue;
    } else if (line.trim() === "") {
      blocks.push(<div key={i} className="h-1" />);
    } else {
      blocks.push(
        <p key={i} className="my-1 text-sm leading-7 text-app-muted">
          {parseInline(line)}
        </p>,
      );
    }

    i += 1;
  }

  return blocks;
}

export type Section = { heading: string; bodyLines: string[] };
export type CardItem = { name: string; desc: string };

/** `## ` 見出しを境界に Markdown をセクション分割する。先頭見出し前はプリアンブルとして返す。 */
export function splitSections(text: string): { preamble: string[]; sections: Section[] } {
  const lines = text.split("\n");
  const preamble: string[] = [];
  const sections: Section[] = [];
  let current: Section | null = null;

  for (const line of lines) {
    if (line.startsWith("## ")) {
      current = { heading: line.slice(3), bodyLines: [] };
      sections.push(current);
    } else if (current) {
      current.bodyLines.push(line);
    } else {
      preamble.push(line);
    }
  }

  return { preamble, sections };
}

/** セクションの規模を表す件数。Gherkin は Scenario 数、それ以外は箇条書き行数。0 ならバッジ非表示。 */
function countItems(section: Section): number {
  if (section.heading.includes("Gherkin")) {
    return section.bodyLines.filter((line) => line.trimStart().startsWith("Scenario")).length;
  }
  return section.bodyLines.filter((line) => line.startsWith("- ")).length;
}

/**
 * セクション本体が `- **名前**: 説明` 形式の箇条書きのみで構成されるときに限り、
 * 名前/説明に分解した配列を返す（カードグリッド化の対象判定を兼ねる）。それ以外は null。
 */
export function parseCardItems(bodyLines: string[]): CardItem[] | null {
  const meaningful = bodyLines.filter((line) => line.trim() !== "");
  if (meaningful.length === 0 || !meaningful.every((line) => line.startsWith("- "))) return null;

  return meaningful.map((line) => {
    const body = line.slice(2);
    const match = body.match(/^\*\*([^*]+)\*\*\s*[:：]?\s*(.*)$/);
    if (match) return { name: match[1], desc: match[2] };
    return { name: body, desc: "" };
  });
}

function SectionCardGrid({ items }: { items: CardItem[] }) {
  // 既定は全カード折り畳み（名前だけ表示）。説明を持つカードはクリックでインライン展開。
  const [open, setOpen] = useState<Set<number>>(() => new Set());

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div
      className="my-1"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: 10,
      }}
    >
      {items.map((item, index) => {
        const isOpen = open.has(index);
        const hasDesc = item.desc.trim() !== "";
        return (
          <button
            key={`${item.name}-${index}`}
            type="button"
            onClick={() => hasDesc && toggle(index)}
            aria-expanded={hasDesc ? isOpen : undefined}
            className="rounded-app-sm border border-app-border bg-app-card px-3 py-2 text-left"
            style={{ cursor: hasDesc ? "pointer" : "default" }}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold text-app-text">{item.name}</span>
              {hasDesc &&
                (isOpen ? (
                  <ChevronDown size={14} className="shrink-0 text-app-dim" />
                ) : (
                  <ChevronRight size={14} className="shrink-0 text-app-dim" />
                ))}
            </span>
            {isOpen && hasDesc && (
              <span className="mt-1.5 block text-xs leading-5 text-app-muted">
                {parseInline(item.desc)}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

function AccordionView({ sections, preamble }: { sections: Section[]; preamble: string[] }) {
  // 初期状態は先頭セクション（概要）のみ開く。spec 切替時は親が key で再マウントしてリセットする。
  const [open, setOpen] = useState<Set<number>>(() => new Set([0]));
  const allOpen = open.size === sections.length;

  const toggle = (index: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const toggleAll = () => {
    setOpen(allOpen ? new Set() : new Set(sections.map((_, index) => index)));
  };

  return (
    <div className="mx-auto max-w-5xl">
      {preamble.some((line) => line.trim() !== "") && (
        <div className="mb-3">{renderBlocks(preamble)}</div>
      )}

      <div className="mb-2 flex justify-end">
        <button
          type="button"
          onClick={toggleAll}
          className="rounded-full border border-app-border bg-app-card px-3 py-1 text-xs font-medium text-app-muted transition-colors hover:text-app-accent-text"
        >
          {allOpen ? "すべて畳む" : "すべて展開"}
        </button>
      </div>

      <div className="space-y-2">
        {sections.map((section, index) => {
          const isOpen = open.has(index);
          const count = countItems(section);
          return (
            <div
              key={`${section.heading}-${index}`}
              className="overflow-hidden rounded-app border border-app-border bg-app-card"
            >
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left"
              >
                <span className="flex min-w-0 items-center gap-2">
                  {isOpen ? (
                    <ChevronDown size={16} className="shrink-0 text-app-dim" />
                  ) : (
                    <ChevronRight size={16} className="shrink-0 text-app-dim" />
                  )}
                  <span className="truncate text-base font-semibold text-app-accent-text">
                    {section.heading}
                  </span>
                </span>
                {count > 0 && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.7rem] ${
                      isOpen
                        ? "bg-app-accent-soft text-app-accent-text"
                        : "bg-app-accent-soft text-app-muted"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
              {isOpen &&
                (() => {
                  const cards = parseCardItems(section.bodyLines);
                  return (
                    <div className="border-t border-app-border px-4 pb-3 pt-2">
                      {cards ? <SectionCardGrid items={cards} /> : renderBlocks(section.bodyLines)}
                    </div>
                  );
                })()}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MarkdownView({ text }: { text: string }) {
  const { preamble, sections } = splitSections(text);

  // セクションが 0〜1 個なら折りたたむ意味がないため従来通り全文を縦に描画（後方互換）。
  if (sections.length <= 1) {
    return <div className="mx-auto max-w-5xl">{renderBlocks(text.split("\n"))}</div>;
  }

  return <AccordionView sections={sections} preamble={preamble} />;
}
