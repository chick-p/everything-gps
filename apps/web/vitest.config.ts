import { cloudflareTest, readD1Migrations } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig(async () => {
  // drizzle/migrations is gitignored and produced by `drizzle-kit generate`
  const migrations = await readD1Migrations("./drizzle/migrations");

  return {
    plugins: [
      cloudflareTest({
        config: true,
        miniflare: {
          bindings: { TEST_MIGRATIONS: migrations },
        },
      }),
    ],
    test: {
      setupFiles: ["./test/apply-migrations.ts"],
    },
  };
});
