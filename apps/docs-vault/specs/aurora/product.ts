import type { ProductFile } from "../../src/schema";

// サンプルプロダクト。SpecVault をクローンしてすぐ動作確認できるよう、
// 個人情報を含まない架空のアプリを 1 件だけ同梱している。
// 自分の仕様書は specs/<your-product>/ に追加すれば自動で読み込まれる
// （aurora 以外の specs/ 配下は .gitignore で公開対象から除外している）。
const product: ProductFile = {
  id: "aurora",
  name: "Aurora",
  description: "サンプル用の架空 BtoC アプリ。SpecVault の表示デモを兼ねたプレースホルダー。",
  icon: "✦",
  tokens: {
    bg: "#0A0A0F",
    bgSurface: "#111118",
    bgCard: "#1A1A24",
    border: "#2A2A3A",
    accent: "#6366F1",
    accentSoft: "#6366F122",
    accentText: "#A5B4FC",
    text: "#F1F0FF",
    textMuted: "#9090AA",
    textDim: "#505070",
    radius: "12px",
    radiusSm: "6px",
    fontDisplay: "Inter, sans-serif",
    fontMono: "JetBrains Mono, monospace",
    tagBg: "#1E1E40",
    tagText: "#A5B4FC",
    shadow: "0 0 24px #6366F114",
    nodeStart: "#6366F1",
    nodeEnd: "#34D399",
    nodeError: "#F87171",
  },
};

export default product;
