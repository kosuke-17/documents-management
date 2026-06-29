import type { CSSProperties } from "react";
import type { ProductTokens } from "../types";

export function themeStyle(tokens: ProductTokens): CSSProperties & Record<`--${string}`, string> {
  return {
    "--bg": tokens.bg,
    "--bg-surface": tokens.bgSurface,
    "--bg-card": tokens.bgCard,
    "--border": tokens.border,
    "--accent": tokens.accent,
    "--accent-soft": tokens.accentSoft,
    "--accent-text": tokens.accentText,
    "--text": tokens.text,
    "--text-muted": tokens.textMuted,
    "--text-dim": tokens.textDim,
    "--tag-bg": tokens.tagBg,
    "--tag-text": tokens.tagText,
    "--node-start": tokens.nodeStart,
    "--node-end": tokens.nodeEnd,
    "--node-error": tokens.nodeError,
    "--radius": tokens.radius,
    "--radius-sm": tokens.radiusSm,
    "--font-display": tokens.fontDisplay,
    "--font-mono": tokens.fontMono,
    "--shadow": tokens.shadow,
  };
}

export function cx(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(" ");
}
