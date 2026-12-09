# @retn0/eslint-config

[![npm version](https://img.shields.io/npm/v/@retn0/eslint-config)](https://www.npmjs.com/package/@retn0/eslint-config)
[![npm downloads](https://img.shields.io/npm/dm/@retn0/eslint-config)](https://www.npmjs.com/package/@retn0/eslint-config)

My personal ESLint configuration.

For a setup with both linters, follow the [combined Oxlint and ESLint guide](../eslint-config-oxlint).

## Requirements

- [Node.js](https://nodejs.org) 24.0.0 or higher
- [ESLint](https://eslint.org) 10.x

## Installation

```sh
# npm
npm install -D eslint @retn0/eslint-config

# pnpm
pnpm add -D eslint @retn0/eslint-config

# yarn
yarn add -D eslint typescript@6 @retn0/eslint-config
```

## Usage

Create an `eslint.config.mjs` file in the root of your project.

```js
import retn0 from '@retn0/eslint-config';

export default retn0({
  environments: ['node'],
});
```

Include your TypeScript files in `tsconfig.json`, then run `npx eslint .`.

## Configuration

- `js` enables JavaScript rules and defaults to `true`.
- `ts` enables TypeScript rules and defaults to `true`. TypeScript files remain in scope with `ts: false`.
- `stylistic` enables code-style rules when `js` or `ts` is enabled and defaults to `true`.
- `react` enables React and React Hooks rules and defaults to `false`.
- `perfectionist` enables sorting rules and defaults to `false`.
- `vitest` enables Vitest rules and globals in test files and defaults to `false`.
- `environments` declares globals for the selected runtimes, such as `node` or `browser`, and defaults to `[]`.

### Local overrides

Pass local overrides after the options object. In the combined setup, append them after the compatibility config as shown below.

```js
import retn0 from '@retn0/eslint-config';
import eslintConfigOxlint from '@retn0/eslint-config-oxlint';
import oxlintConfig from './oxlint.config.mts';

export default retn0({ environments: ['node'] }, eslintConfigOxlint(oxlintConfig), {
  rules: {
    '@stylistic/padding-line-between-statements': 'off',
  },
});
```

## Vitest

The `vitest: true` option enables the recommended Vitest rules and globals for `**/*.{test,spec}.{js,mjs,cjs,jsx,ts,mts,cts,tsx}`. The `environments: ['vitest']` option declares globals for all JS/TS files.

Prefer explicit imports from `vitest`. If using globals in TypeScript, add `vitest/globals` to the test tsconfig.

Use the [combined Vitest setup](../eslint-config-oxlint#vitest) to let the compatibility config suppress duplicate ESLint diagnostics.

## License

MIT © [nbsp1221](https://github.com/nbsp1221)
