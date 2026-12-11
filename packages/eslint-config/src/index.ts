import type { LintOptions } from '@retn0/common';
import type { Linter } from 'eslint';
import { resolveLintOptions } from '@retn0/common';
import type { RuntimeEnvironment } from './configs/base.js';
import { createBaseConfigs } from './configs/base.js';
import { jsConfigs } from './configs/js.js';
import { perfectionistConfigs } from './configs/perfectionist.js';
import { reactHooksConfigs } from './configs/react-hooks.js';
import { reactConfigs } from './configs/react.js';
import { stylisticConfigs } from './configs/stylistic.js';
import { tsConfigs } from './configs/ts.js';
import { unicornConfigs } from './configs/unicorn.js';
import { vitestConfigs } from './configs/vitest.js';

export type { RuntimeEnvironment };

export type ConfigInput = Linter.Config | Linter.Config[];

export interface ConfigOptions extends LintOptions {
  environments?: RuntimeEnvironment[];
  stylistic?: boolean;
  perfectionist?: boolean;
}

export function createConfig(
  options: ConfigOptions = {},
  ...overrides: ConfigInput[]
): Linter.Config[] {
  const { environments = [], stylistic = true, perfectionist = false } = options;

  const { js, ts, react, vitest } = resolveLintOptions(options);

  const config = [
    ...createBaseConfigs({ environments }),
    ...(js ? [...jsConfigs, ...unicornConfigs] : []),
    ...(ts ? tsConfigs : []),
    ...(stylistic && (js || ts) ? stylisticConfigs : []),
    ...(react ? [...reactConfigs, ...reactHooksConfigs] : []),
    ...(perfectionist ? perfectionistConfigs : []),
    ...(vitest ? vitestConfigs : []),
    ...overrides.flat(),
  ] as Linter.Config[];

  return config;
}

export default createConfig;
