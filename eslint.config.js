import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jsxA11y from "eslint-plugin-jsx-a11y";

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    ignores: ["node_modules/", "build/", ".react-router/", "public/build/"],
  },
  {
    files: ["app/**/*.{ts,tsx}"],
    plugins: {
      "react": react,
      "react-hooks": reactHooks,
      "jsx-a11y": jsxA11y,
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      "no-unused-vars": "off",
      "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
      "react/react-in-jsx-scope": "off",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
  {
    // Restrict importing server-only modules strictly inside client-only components and hooks
    files: [
      "app/components/**/*.{ts,tsx}",
      "app/hooks/**/*.{ts,tsx}",
      "app/**/*.client.ts",
      "app/**/*.client.tsx"
    ],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          "patterns": [
            {
              "group": ["**/*.server", "**/*.server.ts", "**/server/**"],
              "message": "Client-side code must not import server-only modules."
            }
          ]
        }
      ]
    }
  }
);
