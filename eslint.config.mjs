import { FlatCompat } from "@eslint/eslintrc";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const compat = new FlatCompat({
  baseDirectory: dirname(fileURLToPath(import.meta.url)),
});
export default [
  {
    ignores: [
      ".next/**",
      "out/**",
      "_next/**",
      "node_modules/**",
      "Calendario Adviento/**",
    ],
  },
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    files: ["components/gl/particles.tsx"],
    rules: { "@typescript-eslint/ban-ts-comment": "warn" },
  },
  {
    files: ["components/hero-canvas.tsx"],
    rules: { "react/no-children-prop": "warn" },
  },
  {
    rules: {
      // Existing components use flexible library types; retain warnings during migration.
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
      "@typescript-eslint/no-require-imports": "warn",
    },
  },
];
