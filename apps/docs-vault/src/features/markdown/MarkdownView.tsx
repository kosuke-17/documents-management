import type { ReactNode } from "react";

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

export function MarkdownView({ text }: { text: string }) {
  const lines = text.split("\n");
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

  return <div className="mx-auto max-w-5xl">{blocks}</div>;
}
