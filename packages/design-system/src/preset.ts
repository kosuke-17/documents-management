/**
 * 両アプリ共通の Tailwind preset。
 * `app.*` カラーは `var(--*)`（theme.css の `:root` で定義）を指すため、
 * 値の正は design-system 側にあり、各アプリ config は preset を読むだけでよい。
 *
 * tailwindcss の型に依存しないプレーンなオブジェクトとして公開し、
 * 各アプリ側の `tailwind.config.ts` が `presets: [preset]` で取り込む。
 */
const preset = {
  theme: {
    extend: {
      colors: {
        app: {
          bg: "var(--bg)",
          surface: "var(--bg-surface)",
          card: "var(--bg-card)",
          elevated: "var(--bg-elevated)",
          border: "var(--border)",
          accent: "var(--accent)",
          "accent-soft": "var(--accent-soft)",
          "accent-text": "var(--accent-text)",
          text: "var(--text)",
          muted: "var(--text-muted)",
          dim: "var(--text-dim)",
          tag: "var(--tag-bg)",
          "tag-text": "var(--tag-text)",
          start: "var(--node-start)",
          end: "var(--node-end)",
          error: "var(--node-error)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      borderRadius: {
        app: "var(--radius)",
        "app-sm": "var(--radius-sm)",
      },
      boxShadow: {
        active: "var(--shadow)",
      },
    },
  },
};

export default preset;
