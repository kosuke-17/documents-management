import type { Config } from "tailwindcss";
import preset from "@specvault/design-system/preset";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  presets: [preset],
} satisfies Config;
