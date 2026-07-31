import type { Config } from "tailwindcss";
import preset from "@specificationvault/design-system/preset";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  presets: [preset],
} satisfies Config;
