import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Reference material and third-party runtime files are not part of the app build.
    "docs/**",
    "public/**",
    "scripts/**",
    "eslint.json",
    // Legacy 3D site is a separate Next.js project deployed under /old-innovix.
    "old-innovix/**",
  ]),
]);

export default eslintConfig;
