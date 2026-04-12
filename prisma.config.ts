import { config } from "dotenv";
import { resolve } from "node:path";
import { defineConfig } from "prisma/config";

// Prisma CLI only auto-loads `.env`, not Next.js's `.env.local`.
// Load both here (same precedence as Next: `.env.local` overrides `.env`).
const root = process.cwd();
config({ path: resolve(root, ".env") });
config({ path: resolve(root, ".env.local"), override: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
});
