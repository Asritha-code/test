import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" makes the built site work under any repo name on GitHub Pages
// (https://<user>.github.io/<repo>/) without editing this file.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
