import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from https://yogitb.github.io/messi-wrapped/
// so every asset URL has to be rooted at /messi-wrapped/.
export default defineConfig({
  plugins: [react()],
  base: "/messi-wrapped/",
});
