import { jsFilePatterns, toEslintConfigs, unicornPolicyLayers } from '@retn0/common';
import unicorn from 'eslint-plugin-unicorn';
import { defineConfig } from 'eslint/config';

export const unicornConfigs = defineConfig([
  {
    name: 'retn0/unicorn/setup',
    files: jsFilePatterns,
    plugins: { unicorn },
  },
  ...toEslintConfigs(unicornPolicyLayers),
]);
