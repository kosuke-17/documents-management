import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";
import { lazyPlugins } from "vite-plus";

export default defineConfig({
  plugins: lazyPlugins(() => [react()]),
});
