import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import next from '@next/eslint-plugin-next';
import hooks from 'eslint-plugin-react-hooks';
import ts from 'typescript-eslint';

export default defineConfig([
  js.configs.recommended,
  ...ts.configs.recommended,
  next.configs['core-web-vitals'],
  hooks.configs.flat.recommended,
  { rules: { '@typescript-eslint/no-explicit-any': 'error' } },
  globalIgnores(['.next/**', 'next-env.d.ts', 'coverage/**', 'playwright-report/**', 'test-results/**']),
]);
