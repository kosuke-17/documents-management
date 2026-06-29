import { useEffect, useState } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode, RefObject, UIEvent } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { kwColor, scenarioStatus, scenarioStatusColor } from "../../constants";
import type { ScenarioRun } from "../../types";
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
  // 閲覧プレビューに埋め込むチェックコントロール（確認状態を共有）
  scenarios: ScenarioRun[];
  onCheckAll: () => void;
  onCheckScenario: (id: string) => void;
};

const segTab = (active: boolean): CSSProperties => ({
  background: active ? "#FFFFFF" : "transparent",
  color: active ? "var(--text)" : "var(--text-dim)",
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
      fontFamily: "var(--font-mono)",
      color,
    }}
  >
    <span style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />
    {label}
  </span>
);

// チェックボックスの3状態（未チェック / 一部チェック / チェック済み）
type CheckState = "unchecked" | "partial" | "checked";

/** Feature 内の全シナリオのチェック集計。 */
function featureCheckState(scenarios: ScenarioRun[]): CheckState {
  if (scenarios.length === 0) return "unchecked";
  const checked = scenarios.filter((s) => scenarioStatus(s.steps) === "pass").length;
  if (checked === 0) return "unchecked";
  if (checked === scenarios.length) return "checked";
  return "partial";
}

const CHECKED_COLOR = scenarioStatusColor("pass");

/** クリックで確認状態をトグルするチェックボックス（即時・アニメーションなし）。 */
function CheckBox({
  label,
  state,
  disabled,
  title,
  onClick,
}: {
  label: string;
  state: CheckState;
  disabled: boolean;
  title: string;
  onClick: () => void;
}) {
  const on = state === "checked";
  const partial = state === "partial";
  const active = on || partial;
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick();
      }}
      disabled={disabled}
      title={title}
      style={{
        flex: "0 0 auto",
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        background: active ? `${CHECKED_COLOR}14` : "transparent",
        border: `1px solid ${active ? `${CHECKED_COLOR}66` : "rgba(20,20,35,0.18)"}`,
        color: active ? CHECKED_COLOR : "var(--text-dim)",
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        fontWeight: 600,
        padding: "2px 9px",
        borderRadius: 6,
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <span
        style={{
          width: 13,
          height: 13,
          flex: "0 0 auto",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 3,
          fontSize: 10,
          lineHeight: 1,
          color: active ? "#FFFFFF" : "transparent",
          background: on ? CHECKED_COLOR : partial ? `${CHECKED_COLOR}80` : "transparent",
          border: `1.5px solid ${active ? CHECKED_COLOR : "rgba(20,20,35,0.30)"}`,
        }}
      >
        {on ? "✓" : partial ? "–" : ""}
      </span>
      {label}
    </button>
  );
}

const FEATURE_RE = /^Feature:/;
const SCENARIO_RE = /^(Scenario:|Scenario Outline:)/;
const BACKGROUND_RE = /^Background:/;

type LineKind = "feature" | "section" | "body";

/** 各行に「属する Feature 見出し / Section 見出し」と Scenario index を割り当てる。 */
function analyzeLines(lines: string[]) {
  const kind: LineKind[] = [];
  const featureOf: (number | null)[] = [];
  const sectionOf: (number | null)[] = [];
  const scIdxOf: (number | null)[] = []; // Scenario 見出し行のみ scenarios[] の index
  let curF: number | null = null;
  let curS: number | null = null;
  let scCounter = -1;

  lines.forEach((ln, i) => {
    const t = ln.trim();
    if (FEATURE_RE.test(t)) {
      kind[i] = "feature";
      featureOf[i] = null;
      sectionOf[i] = null;
      scIdxOf[i] = null;
      curF = i;
      curS = null;
    } else if (SCENARIO_RE.test(t) || BACKGROUND_RE.test(t)) {
      kind[i] = "section";
      featureOf[i] = curF;
      sectionOf[i] = null;
      curS = i;
      if (SCENARIO_RE.test(t)) {
        scCounter += 1;
        scIdxOf[i] = scCounter;
      } else {
        scIdxOf[i] = null;
      }
    } else {
      kind[i] = "body";
      featureOf[i] = curF;
      sectionOf[i] = curS;
      scIdxOf[i] = null;
    }
  });

  return { kind, featureOf, sectionOf, scIdxOf };
}

function Preview({
  text,
  scenarios,
  dirty,
  onCheckAll,
  onCheckScenario,
}: {
  text: string;
  scenarios: ScenarioRun[];
  dirty: boolean;
  onCheckAll: () => void;
  onCheckScenario: (id: string) => void;
}) {
  const lines = text.split("\n");
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});
  // テスト切り替え・編集で行番号が変わるため、折りたたみ状態はリセット
  useEffect(() => setCollapsed({}), [text]);

  const fState = featureCheckState(scenarios);
  const { kind, featureOf, sectionOf, scIdxOf } = analyzeLines(lines);

  // Feature ごとの Scenario セクション見出し行（Feature トグルで一括開閉する対象）
  const scenarioSectionsByFeature: Record<number, number[]> = {};
  lines.forEach((_, i) => {
    if (kind[i] === "section" && scIdxOf[i] != null && featureOf[i] != null) {
      const f = featureOf[i] as number;
      (scenarioSectionsByFeature[f] ??= []).push(i);
    }
  });

  const toggleSection = (i: number) => setCollapsed((c) => ({ ...c, [i]: !c[i] }));
  // Feature トグル: 配下の全 Scenario をまとめて畳む / 開く
  const toggleFeature = (sections: number[], collapseAll: boolean) =>
    setCollapsed((c) => {
      const next = { ...c };
      sections.forEach((s) => {
        next[s] = collapseAll;
      });
      return next;
    });

  // Scenario セクションが畳まれていれば、その body 行を隠す（Feature 説明・見出しは常に表示）
  const visible = (i: number) => sectionOf[i] == null || !collapsed[sectionOf[i] as number];

  return (
    <div>
      {lines.map((ln, i) => {
        if (!visible(i)) return null;
        const { indent, segs } = highlightLine(ln);
        const isFeature = kind[i] === "feature";
        const isHeading = isFeature || kind[i] === "section";
        const featureSections = isFeature ? (scenarioSectionsByFeature[i] ?? []) : [];
        const isCollapsed = isFeature
          ? featureSections.length > 0 && featureSections.every((s) => collapsed[s])
          : !!collapsed[i];
        const toggleTitle = isFeature
          ? isCollapsed
            ? "全シナリオを開く"
            : "全シナリオを畳む"
          : isCollapsed
            ? "展開"
            : "折りたたみ";

        let control: ReactNode = null;
        if (kind[i] === "feature" && scenarios.length > 0) {
          control = (
            <CheckBox
              label="全体"
              state={fState}
              disabled={dirty}
              title={
                dirty ? "保存してからチェックできます" : "Feature 内の全シナリオをまとめてチェック"
              }
              onClick={onCheckAll}
            />
          );
        } else if (kind[i] === "section" && scIdxOf[i] != null) {
          const sc = scenarios[scIdxOf[i] as number];
          if (sc) {
            const checked = scenarioStatus(sc.steps) === "pass";
            control = (
              <CheckBox
                label="チェック"
                state={checked ? "checked" : "unchecked"}
                disabled={dirty}
                title={dirty ? "保存してからチェックできます" : "このシナリオをチェック"}
                onClick={() => onCheckScenario(sc.id)}
              />
            );
          }
        }
        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: isHeading ? 6 : 10,
              paddingLeft: `${indent}ch`,
              minHeight: segs.length === 0 ? 18 : 22,
            }}
          >
            {isHeading && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (isFeature) toggleFeature(featureSections, !isCollapsed);
                  else toggleSection(i);
                }}
                aria-label={toggleTitle}
                title={toggleTitle}
                style={{
                  flex: "0 0 auto",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 16,
                  height: 16,
                  padding: 0,
                  border: "none",
                  background: "transparent",
                  cursor: "pointer",
                  color: "var(--text-dim)",
                }}
              >
                {isCollapsed ? <ChevronRight size={14} /> : <ChevronDown size={14} />}
              </button>
            )}
            <span
              style={{
                flex: control ? "0 1 auto" : "1 1 auto",
                minWidth: 0,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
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
            </span>
            {control}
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
  scenarios,
  onCheckAll,
  onCheckScenario,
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
          background: "var(--bg-card)",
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
          <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#A0A0AC" }}>
            {lineCount} 行
          </span>
        )}
        {editMode && dirty && (
          <span style={{ fontSize: 10, fontFamily: "var(--font-mono)", color: "#D97706" }}>
            ● 未保存
          </span>
        )}

        <span style={{ flex: 1 }} />

        {!editMode && (
          <>
            {legendItem(kwColor("Given"), "Given")}
            {legendItem(kwColor("When"), "When")}
            {legendItem(kwColor("Then"), "Then")}
          </>
        )}
        {editMode && (
          <>
            <span
              style={{
                fontSize: 12,
                color: CHECKED_COLOR,
                transition: "opacity 0.2s",
                opacity: saved ? 1 : 0,
              }}
            >
              ✓ 保存済み
            </span>
            <button
              onClick={doSave}
              style={{
                background: "var(--accent)",
                border: "1px solid var(--accent)",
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
            background: "var(--bg-elevated)",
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
              fontFamily: "var(--font-mono)",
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
              color: "var(--accent)",
              fontFamily: "var(--font-mono)",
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
            background: "var(--bg-card)",
            padding: "16px 20px",
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            lineHeight: 1.8,
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
          }}
        >
          <Preview
            text={draftGherkin}
            scenarios={scenarios}
            dirty={dirty}
            onCheckAll={onCheckAll}
            onCheckScenario={onCheckScenario}
          />
        </div>
      )}
    </div>
  );
}
