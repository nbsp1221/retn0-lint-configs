import js from '@eslint/js';
import { jsFilePatterns, jsPolicyLayers, toEslintConfigs } from '@retn0/common';
import unicorn from 'eslint-plugin-unicorn';
import { defineConfig } from 'eslint/config';

export const jsConfigs = defineConfig([
  {
    name: 'retn0/js/recommended',
    files: jsFilePatterns,
    plugins: {
      js,
      unicorn,
    },
    extends: ['js/recommended'],
  },
  ...toEslintConfigs(jsPolicyLayers),
]);
