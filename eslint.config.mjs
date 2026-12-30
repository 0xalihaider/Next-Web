import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: jsxA11y.flatConfigs.strict.rules },
  // The design system resets lists with [role='list'], which also keeps list semantics in Safari.
  { rules: { 'jsx-a11y/no-redundant-roles': ['error', { ul: ['list'], ol: ['list'] }] } },
  globalIgnores(['version 1/**', '.next/**', 'next-env.d.ts', 'Design System/**', '.claude/**', 'reports/**']),
]);
