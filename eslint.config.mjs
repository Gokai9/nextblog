import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import nextblogRules from './eslint-rules/nextblog.js';

const nextblogPlugin = {
  rules: {
    'no-banned-tailwind-values': nextblogRules.rules['no-banned-tailwind-values'],
    'no-hardcoded-colors': nextblogRules.rules['no-hardcoded-colors'],
    'no-wrong-component-location': nextblogRules.rules['no-wrong-component-location'],
    'no-destructive-hover-accent': nextblogRules.rules['no-destructive-hover-accent'],
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    plugins: {
      nextblog: nextblogPlugin,
    },
    rules: {
      'nextblog/no-banned-tailwind-values': 'error',
      // no-hardcoded-colors is scoped to components/ below (design-system boundary).
      // Route pages and app/componets/ are legacy Phase-4 scope, not yet migrated.
      'nextblog/no-hardcoded-colors': 'off',
      'nextblog/no-wrong-component-location': 'error',
      // A destructive variant must deepen its own destructive tone on hover,
      // never shift to a different accent color.
      'nextblog/no-destructive-hover-accent': 'error',
    },
  },
  {
    files: ['components/**/*.{ts,tsx,js,jsx}'],
    plugins: {
      nextblog: nextblogPlugin,
    },
    rules: {
      'nextblog/no-hardcoded-colors': 'error',
    },
  },
]);
