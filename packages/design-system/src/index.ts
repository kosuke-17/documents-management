export type { DesignTokens } from "./tokens";
export { tokens, cssVarNames } from "./tokens";
export {
  specificationStatusColor,
  stepStatusColor,
  runStatusColor,
  scenarioStatusColor,
  gherkinKeywordColor,
  inkColor,
} from "./semantic";
export { default as tailwindPreset } from "./preset";

/** className 結合ヘルパー（両アプリ共通） */
export function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}
