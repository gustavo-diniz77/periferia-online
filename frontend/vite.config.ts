import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

export default defineConfig(({ command, isPreview }) => ({
  server: {
    host: "127.0.0.1",
    watch: { ignored: ["**/.tools.local/**"] },
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({ server: { entry: "server" } }),
    (command === "build" || isPreview) && nitro({ preset: "node_server" }),
    react(),
  ],
}));
