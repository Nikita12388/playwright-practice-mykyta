import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import playwright from "eslint-plugin-playwright";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  // Folders that ESLint must not check (reports, build artifacts).
  globalIgnores(["node_modules/", "playwright-report/", "test-results/", "blob-report/"]),

  // Base rules for all JS/TS files. Tests run in Node.js, not in the browser.
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },

  // TypeScript rules that use type information (needed for no-floating-promises).
  {
    files: ["**/*.{ts,mts,cts}"],
    extends: [tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        projectService: {
          // Files outside tsconfig "include" that may still be type-checked.
          allowDefaultProject: ["eslint.config.mjs"],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // Error when a Promise is not awaited (forgotten `await`).
      "@typescript-eslint/no-floating-promises": "error",
      // Error when a Promise is passed where a normal value is expected (e.g. `if (page.isVisible())`).
      "@typescript-eslint/no-misused-promises": "error",
      // Error when `await` is used on something that is not a Promise.
      "@typescript-eslint/await-thenable": "error",
    },
  },

  // Playwright rules for test files only.
  {
    files: ["tests/**/*.ts"],
    extends: [playwright.configs["flat/recommended"]],
    rules: {
      // Forbid page.pause() left in the code.
      "playwright/no-page-pause": "error",
      // Forbid test.only / describe.only left in the code.
      "playwright/no-focused-test": "error",
      // Require `await` before Playwright async methods and expects.
      "playwright/missing-playwright-await": "error",
      // Forbid fixed waits such as page.waitForTimeout(3000).
      "playwright/no-wait-for-timeout": "error",
    },
  },
]);
