import eslint from '@eslint/js';
import stylistic from '@stylistic/eslint-plugin';
import astro from 'eslint-plugin-astro';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  // In the main checkout, .claude/ holds other worktrees with their own copy of the source.
  globalIgnores(['.claude/', '.astro/', 'dist/', 'playwright-report/', 'test-results/']),
  eslint.configs.recommended,
  tseslint.configs.recommended,
  tseslint.configs.stylistic,
  astro.configs.recommended,
  astro.configs['jsx-a11y-recommended'],
  {
    files: ['**/*.{mjs,ts}'],
    // Scripts inside .astro files are indented with their markup, which Stylistic cannot follow.
    ignores: ['**/*.astro/*'],
    extends: [
      stylistic.configs.customize({
        indent: 2,
        quotes: 'single',
        semi: true,
        arrowParens: true,
        braceStyle: '1tbs',
        commaDangle: 'always-multiline',
        quoteProps: 'as-needed',
      }),
    ],
    rules: {
      '@stylistic/operator-linebreak': ['error', 'after', { overrides: { '?': 'before', ':': 'before', '|': 'before' } }],
      // Lists such as the month names wrap to fit.
      '@stylistic/list-style': 'off',
    },
  },
  {
    files: ['**/*.{mjs,ts,astro}'],
    plugins: { '@stylistic': stylistic },
    rules: {
      'no-warning-comments': 'error',
      '@stylistic/quotes': ['error', 'single', { avoidEscape: true, allowTemplateLiterals: 'always' }],
      '@stylistic/semi': 'error',
      '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
      '@typescript-eslint/consistent-type-definitions': ['error', 'type'],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
    },
  },
  {
    files: ['**/*.mjs', '*.config.ts'],
    languageOptions: { globals: globals.node },
  },
]);
