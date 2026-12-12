# @owvy/eslint-config

Strict, type-aware ESLint for every owvy package. One line per repo.

```sh
npm i -D eslint typescript @owvy/eslint-config
```

```js
// eslint.config.js (use eslint.config.mjs in CommonJS packages)
import { owvy } from '@owvy/eslint-config';

export default owvy({ tsconfigRootDir: import.meta.dirname });
// React package:
// export default owvy({ react: true, tsconfigRootDir: import.meta.dirname });
```

Options:

| Option            | Default                             |                                                                                         |
| ----------------- | ----------------------------------- | --------------------------------------------------------------------------------------- |
| `tsconfigRootDir` | `process.cwd()`                     | Pass `import.meta.dirname`.                                                             |
| `react`           | `false`                             | React hooks and `@eslint-react` rules.                                                  |
| `publicApi`       | `['src/index.ts', 'src/index.tsx']` | Files whose exports must have JSDoc.                                                    |
| `ignores`         | `[]`                                | Added to the default ignores: `dist`, `build`, `coverage`, `node_modules` and `*.d.ts`. |

TypeScript config files (`tsup.config.ts`, `vitest.config.ts`) must be in your `tsconfig.json` `include`, for example `"include": ["src", "test", "*.ts"]`.

## What's in it

| Plugin                                                                           | What it enforces                                                                                                                 |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `@eslint/js`, typescript-eslint **`strictTypeChecked` + `stylisticTypeChecked`** | No `any`, no unsafe `any` flow, safe promises, exhaustive `switch`, `import type`, readonly class members                        |
| `eslint-plugin-unicorn`                                                          | Modern JS: `node:` imports, `.at()`, `for…of`, `Number.isSafeInteger`, better errors. The noisy naming rules are off.            |
| `eslint-plugin-import-x`                                                         | No import cycles; dependencies must be declared in `package.json` (dev-only files may use devDependencies); no duplicate imports |
| `eslint-plugin-perfectionist`                                                    | Sorted imports and exports (auto-fixable)                                                                                        |
| `eslint-plugin-sonarjs`                                                          | Cognitive complexity ≤ 15, duplicated branches, nested template literals, slow regular expressions                               |
| `eslint-plugin-regexp`                                                           | Broken, redundant or slow regular expressions                                                                                    |
| `@eslint-community/eslint-plugin-eslint-comments`                                | Every `eslint-disable` must name the rule and say why                                                                            |
| `eslint-plugin-jsdoc`                                                            | Exported functions, classes and types in `publicApi` files need a description                                                    |
| `@vitest/eslint-plugin`                                                          | No `.only` or `.skip` left in, every test asserts                                                                                |
| `eslint-plugin-react-hooks` + `@eslint-react` (with `react: true`)               | Rules of hooks, keys, effects, refs. React 19-only suggestions are off, because owvy libraries also support React 18.            |

**Tests** (`*.test.*`, `test/`, setup files) keep full type safety, with the rules that fight test idioms relaxed (empty functions, fake thenables, deeply nested calls). **Scripts and config files** get Node globals and may use `console`.

Extend it like any flat config:

```js
export default [
  ...owvy({ tsconfigRootDir: import.meta.dirname }),
  { rules: { 'sonarjs/cognitive-complexity': ['error', 20] } },
];
```

Requires ESLint 10 and TypeScript 5.8–6.0. typescript-eslint does not support TypeScript 7 yet.
