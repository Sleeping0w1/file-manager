import js from "@eslint/js";
import globals from "globals";
import prettierPlugin from "eslint-plugin-prettier";
import prettierConfig from "eslint-config-prettier";

export default [
  js.configs.recommended,
  prettierConfig,

  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: "module",
      globals: {
        ...globals.node,
        ...globals.es2021
      }
    },
    plugins: {
      prettier: prettierPlugin
    },
    rules: {
      "no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          ignoreRestSiblings: true,
          caughtErrors: "none"
        }
      ],
      "no-console": "off",
      "no-undef": "error",
      "no-extra-semi": "error",
      "no-dupe-keys": "error",
      "no-unreachable": "error",
      eqeqeq: ["error", "always"],
      curly: ["error", "all"],
      "no-var": "error",
      "prefer-const": "error",
      "no-sync": "warn",
      "prefer-promise-reject-errors": "error",
      "no-buffer-constructor": "error",
      "no-path-concat": "error",

      "prettier/prettier": [
        "error",
        {},
        {
          usePrettierrc: true
        }
      ]
    }
  },
  {
    ignores: ["node_modules/", "dist/", "build/", "coverage/", "*.min.js", "**/.*"]
  }
];
