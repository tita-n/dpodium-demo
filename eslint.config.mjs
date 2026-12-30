import { defineConfig, globPatterns } from "eslint/config";
import nextTs from "eslint-config-next/typescript";
import nextCore from "eslint-config-next/core-web-vitals";

const nextConfig = defineConfig({
  files: [
    "./next.config.ts",
    "./next.config.mjs",
    "./next.config.mjs",
    "./next-env.d.ts",
  ],
  ignores: [
    "/.next/**",
    "./dist/**",
    "./build/**",
    "./next/env/**",
  ],
  coreWebVitals: globPatterns(
    "/.next/**",
    "./dist/**",
    "./build/**",
    "./next-env.d.ts",
  ),
});

export default nextConfig;
