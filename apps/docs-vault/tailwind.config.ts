import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        app: {
          bg: "var(--bg)",
          surface: "var(--bg-surface)",
          card: "var(--bg-card)",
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
  plugins: [],
} satisfies Config;
