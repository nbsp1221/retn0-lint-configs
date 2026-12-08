import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/index.ts'],
  clean: true,
  dts: { eager: true },
  fixedExtension: false,
  format: ['esm'],
  deps: {
    // Bundle the core rule list so the standalone preset does not inherit the adapter's peer range.
    alwaysBundle: ['@retn0/common', 'eslint-plugin-oxlint'],
  },
});
