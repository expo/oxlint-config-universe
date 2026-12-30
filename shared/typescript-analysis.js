import { defineConfig } from 'oxlint';

/**
 * Type-aware TypeScript rules.
 *
 * These rules require access to the TypeScript type checker and must be
 * enabled with the `typeAware` option in your oxlint config.
 *
 * Extends the base typescript config.
 */
/** @type {import('oxlint').OxlintConfig} */
const config = defineConfig({
  plugins: ['typescript'],
  options: {
    typeAware: true,
  },
  rules: {
    'typescript/await-thenable': 'warn',
    'typescript/no-array-delete': 'warn',
    'typescript/no-confusing-non-null-assertion': 'warn',
    'typescript/no-confusing-void-expression': 'warn',
    'typescript/no-extra-non-null-assertion': 'warn',
    'typescript/no-floating-promises': [
      'warn',
      {
        // The test runner waits for these promises
        allowForKnownSafeCalls: [
          {
            from: 'package',
            package: 'node:test',
            // The last four are methods, such as `it.skip`
            name: ['describe', 'it', 'suite', 'test', 'expectFailure', 'only', 'skip', 'todo'],
          },
        ],
      },
    ],
    'typescript/no-implied-eval': 'warn',
    'typescript/no-for-in-array': 'error',
    'typescript/no-meaningless-void-operator': 'warn',
    'typescript/no-misused-promises': ['error', { checksVoidReturn: false }],
    'typescript/no-misused-spread': 'warn',
    'typescript/no-this-alias': 'warn',
    'typescript/no-unnecessary-type-assertion': 'warn',
    'typescript/only-throw-error': 'warn',
    'typescript/prefer-as-const': 'warn',
    'typescript/prefer-includes': 'warn',
    'typescript/prefer-nullish-coalescing': 'warn',
    'typescript/prefer-optional-chain': 'warn',
    'typescript/prefer-readonly': 'warn',
    'typescript/prefer-string-starts-ends-with': 'warn',
    'typescript/prefer-ts-expect-error': 'warn',

    'typescript/return-await': ['error', 'always'],
  },
});

export default config;
