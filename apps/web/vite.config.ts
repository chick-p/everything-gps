import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [cloudflare()],
  build: {
    minify: true,
  },
  environments: {
    client: {
      build: {
        rollupOptions: {
          input: "./src/client.tsx",
          output: {
            // src/index.tsx loads the client bundle from this fixed path in production
            entryFileNames: "static/client.js",
          },
        },
      },
    },
  },
});
