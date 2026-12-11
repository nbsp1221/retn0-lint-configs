import type { PolicyLayer } from '../types.js';

const filenameCase = { case: 'kebabCase' } as const;

export const unicornPolicyLayers: PolicyLayer[] = [
  {
    name: 'unicorn/filename',
    files: ['**/*.{ts,tsx}'],
    rules: {
      /**
       * @see https://oxc.rs/docs/guide/usage/linter/rules/unicorn/filename-case
       */
      'unicorn/filename-case': {
        config: ['error', filenameCase],
        tools: {
          eslint: { config: ['error', { ...filenameCase, checkDirectories: false }] },
          oxlint: {},
        },
      },
    },
  },
];
