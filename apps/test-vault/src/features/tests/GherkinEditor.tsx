import type { CSSProperties, KeyboardEvent, RefObject, UIEvent } from "react";
import { highlightLine } from "./gherkinParser";

type Props = {
  draftGherkin: string;
  mode: "view" | "edit";
  dirty: boolean;
  saved: boolean;
  editorFocused: boolean;
  taRef: RefObject<HTMLTextAreaElement | null>;
  gutRef: RefObject<HTMLDivElement | null>;
  setViewMode: () => void;
  setEditMode: () => void;
  onGherkin: (value: string) => void;
  onGherkinKey: (e: KeyboardEvent<HTMLTextAreaElement>) => void;
  onEditorScroll: (e: UIEvent<HTMLTextAreaElement>) => void;
  onEditorFocus: () => void;
  onEditorBlur: () => void;
  doSave: () => void;
};

const segTab = (active: boolean): CSSProperties => ({
  background: active ? "#FFFFFF" : "transparent",
  color: active ? "#1A1A22" : "#71717A",
  border: "none",
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  padding: "3px 14px",
  cursor: "pointer",
  boxShadow: active ? "0 1px 2px rgba(20,20,35,0.12)" : undefined,
});

const legendItem = (color: string, label: string) => (
  <span
    style={{
      display: "flex",
      alignItems: "center",
      gap: 4,
      fontSize: 10,
      fontFamily: "'JetBrains Mono',monospace",
      color,
    }}
  >
    <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
    {label}
  </span>
);

function Preview({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <div>
      {lines.map((ln, i) => {
        const { indent, segs } = highlightLine(ln);
        return (
          <div key={i} style={{ paddingLeft: `${indent}ch`, minHeight: 22 }}>
            {segs.length === 0
              ? " "
              : segs.map((s, j) => (
                  <span
                    key={j}
                    style={{
                      color: s.color,
                      fontWeight: s.bold ? 700 : 400,
                      fontStyle: s.italic ? "italic" : "normal",
                    }}
                  >
                    {s.text}
                  </span>
                ))}
          </div>
        );
      })}
    </div>
  );
}

export function GherkinEditor({
  draftGherkin,
  mode,
  dirty,
  saved,
  editorFocused,
  taRef,
  gutRef,
  setViewMode,
  setEditMode,
  onGherkin,
  onGherkinKey,
  onEditorScroll,
  onEditorFocus,
  onEditorBlur,
  doSave,
}: Props) {
  const lineCount = draftGherkin.split("\n").length;
  const lineNumbers = Array.from({ length: lineCount }, (_, i) => i + 1).join("\n");
  const editMode = mode === "edit";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: 0, width: "100%" }}>
      <div
        style={{
          flex: "0 0 auto",
          height: 40,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "0 12px 0 16px",
          borderBottom: "1px solid rgba(20,20,35,0.07)",
          background: "rgba(255,255,255,0.35)",
        }}
      >
        <div
          style={{
            display: "flex",
            background: "rgba(20,20,35,0.05)",
            border: "1px solid rgba(20,20,35,0.07)",
            borderRadius: 8,
            padding: 2,
            gap: 2,
          }}
        >
          <button onClick={setViewMode} style={segTab(!editMode)}>
            閲覧
          </button>
          <button onClick={setEditMode} style={segTab(editMode)}>
            編集
          </button>
        </div>

        {editMode && (
          <span
            style={{ fontSize: 10, fontFamily: "'JetBrains Mono',monospace", color: "#A0A0AC" }}
          >
            {lineCount} 行
          </span>
        )}
        {editMode && dirty && (
          <span
            style={{ fontSize: 10, fontFamily: "'JetBrains Mono',monospace", color: "#D97706" }}
          >
            ● 未保存
          </span>
        )}

        <span style={{ flex: 1 }} />

        {!editMode && (
          <>
            {legendItem("#2F8F5B", "Given")}
            {legendItem("#3B6FA8", "When")}
            {legendItem("#8A6D2E", "Then")}
          </>
        )}
        {editMode && (
          <>
            <span
              style={{
                fontSize: 12,
                color: "#16A34A",
                transition: "opacity 0.2s",
                opacity: saved ? 1 : 0,
              }}
            >
              ✓ 保存済み
            </span>
            <button
              onClick={doSave}
              style={{
                background: "#1A1A22",
                border: "1px solid #1A1A22",
                color: "#FFFFFF",
                fontSize: 12,
                padding: "4px 14px",
                borderRadius: 8,
                cursor: "pointer",
                boxShadow: "0 1px 3px rgba(20,20,35,0.18)",
              }}
            >
              保存
            </button>
          </>
        )}
      </div>

      {editMode ? (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            background: "rgba(255,255,255,0.92)",
            transition: "box-shadow 0.15s",
            boxShadow: editorFocused
              ? "inset 0 0 0 2px rgba(20,20,35,0.42)"
              : "inset 0 0 0 1px rgba(20,20,35,0.05)",
          }}
        >
          <div
            ref={gutRef}
            style={{
              flex: "0 0 auto",
              width: 44,
              overflow: "hidden",
              textAlign: "right",
              padding: "14px 8px",
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: 13,
              lineHeight: 1.8,
              color: "#C4C4CC",
              userSelect: "none",
              whiteSpace: "pre",
              borderRight: "1px solid rgba(20,20,35,0.05)",
            }}
          >
            {lineNumbers}
          </div>
          <textarea
            ref={taRef}
            value={draftGherkin}
            onChange={(e) => onGherkin(e.target.value)}
            onKeyDown={onGherkinKey}
            onScroll={onEditorScroll}
            onFocus={onEditorFocus}
            onBlur={onEditorBlur}
            wrap="off"
            spellCheck={false}
            style={{
              flex: 1,
              minWidth: 0,
              resize: "none",
              background: "transparent",
              border: "none",
              outline: "none",
              color: "#2A2A33",
              fontFamily: "'JetBrains Mono',monospace",
              fontSize: 13,
              lineHeight: 1.8,
              padding: "14px 12px",
              overflow: "auto",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflow: "auto",
            background: "rgba(250,250,251,0.4)",
            padding: "16px 20px",
            fontFamily: "'JetBrains Mono',monospace",
            fontSize: 13,
            lineHeight: 1.8,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          <Preview text={draftGherkin} />
        </div>
      )}
    </div>
  );
}
