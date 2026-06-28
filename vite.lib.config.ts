import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, "src/lib.ts"),
      formats: ["es"],
      fileName: "team-builder",
    },
    rollupOptions: {
      // Peer deps — the consuming app provides these
      external: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react-router-dom",
        "@mui/material",
        "@mui/material/styles",
        "@mui/icons-material",
        "@emotion/react",
        "@emotion/styled",
        "framer-motion",
        "recharts",
        "three",
        "three-stdlib",
        "@react-three/fiber",
        "@react-three/drei",
      ],
    },
    sourcemap: true,
    outDir: "dist",
    emptyOutDir: true,
  },
});
