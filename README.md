# @owvy/config

The strict TypeScript, ESLint and Prettier setup every [owvy](https://github.com/owvy) package uses, in one package.

```sh
npm i -D @owvy/config typescript eslint prettier
```

TypeScript 5.8–6.0, ESLint 10, Prettier 3. typescript-eslint does not support TypeScript 7 yet.

## Setup

```js
// eslint.config.js (eslint.config.mjs in CommonJS packages)
import { owvy } from '@owvy/config/eslint';

export default owvy({ tsconfigRootDir: import.meta.dirname });
// React: owvy({ react: true, tsconfigRootDir: import.meta.dirname })
```

```jsonc
// tsconfig.json: everything (tests, examples, *.config.ts files)
{ "extends": "@owvy/config/tsconfig/base.json", "include": ["src", "test", "*.ts"] }
```

```jsonc
// tsconfig.src.json: the published source
{ "extends": "@owvy/config/tsconfig/lib.json", "include": ["src"], "exclude": ["src/**/*.test.*"] }
```

```jsonc
// package.json
{
  "prettier": "@owvy/config/prettier",
  "scripts": {
    "lint": "eslint . --max-warnings=0 && prettier --check .",
    "typecheck": "tsc -p tsconfig.src.json && tsc -p tsconfig.json",
  },
}
```

## What's included

| Import                                 | What it is                                                             |
| -------------------------------------- | ---------------------------------------------------------------------- |
| `@owvy/config/eslint`                  | `owvy(options)`: strict, type-aware ESLint flat config                 |
| `@owvy/config/prettier`                | Tabs, single quotes, 120 columns; JSON, Markdown and YAML use 2 spaces |
| `@owvy/config/tsconfig/base.json`      | Strictest TypeScript, for tests, examples, scripts and apps            |
| `@owvy/config/tsconfig/lib.json`       | Library source: base + `isolatedDeclarations`                          |
| `@owvy/config/tsconfig/react.json`     | base + DOM + JSX                                                       |
| `@owvy/config/tsconfig/react-lib.json` | React library source                                                   |

### ESLint options

| Option            | Default                             |                                                                                         |
| ----------------- | ----------------------------------- | --------------------------------------------------------------------------------------- |
| `tsconfigRootDir` | `process.cwd()`                     | Pass `import.meta.dirname`.                                                             |
| `react`           | `false`                             | React hooks and `@eslint-react` rules.                                                  |
| `publicApi`       | `['src/index.ts', 'src/index.tsx']` | Files whose exports must have JSDoc.                                                    |
| `ignores`         | `[]`                                | Added to the default ignores: `dist`, `build`, `coverage`, `node_modules` and `*.d.ts`. |

TypeScript config files (`tsup.config.ts`, `vitest.config.ts`) must be in `tsconfig.json`'s `include`.

Extend it like any flat config:

```js
export default [
  ...owvy({ tsconfigRootDir: import.meta.dirname }),
  { rules: { 'sonarjs/cognitive-complexity': ['error', 20] } },
];
```

### ESLint rules

| Plugin                                                                           | What it enforces                                                                                                                                                                                 |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `@eslint/js`, typescript-eslint **`strictTypeChecked` + `stylisticTypeChecked`** | No `any`, no unsafe `any` flow, safe promises, exhaustive `switch`, `import type`, readonly class members                                                                                        |
| Extra typescript-eslint and core rules                                           | Booleans only in conditions (`if (count)` must be `if (count > 0)`), no narrowing `as` casts, numeric `.sort()` needs a comparator, no shadowing, braces on every block, `${}` in a plain string |
| `eslint-plugin-unicorn`                                                          | Modern JS: `node:` imports, `.at()`, `for…of`, `Number.isSafeInteger`, better errors. The noisy naming rules are off.                                                                            |
| `eslint-plugin-import-x`                                                         | No import cycles; dependencies must be declared in `package.json` (dev-only files may use devDependencies); no duplicate imports; named exports only (config and story files may default-export) |
| `eslint-plugin-perfectionist`                                                    | Sorted imports and exports (auto-fixable)                                                                                                                                                        |
| `eslint-plugin-sonarjs`                                                          | Cognitive complexity ≤ 15, duplicated branches, nested template literals, slow regular expressions                                                                                               |
| `eslint-plugin-regexp`                                                           | Broken, redundant or slow regular expressions                                                                                                                                                    |
| `@eslint-community/eslint-plugin-eslint-comments`                                | Every `eslint-disable` must name the rule and say why                                                                                                                                            |
| `eslint-plugin-jsdoc`                                                            | Exported functions, classes and types in `publicApi` files need a description                                                                                                                    |
| `@vitest/eslint-plugin`                                                          | No `.only` or `.skip` left in, every test asserts, no assertions hidden behind `if`, `toStrictEqual` over `toEqual`, `toThrow` names the error                                                   |
| `eslint-plugin-react-hooks` + `@eslint-react` (with `react: true`)               | Rules of hooks, keys, effects, refs. React 19-only suggestions are off, because owvy libraries also support React 18.                                                                            |

**Tests** (`*.test.*`, `test/`, setup files) keep full type safety, with the rules that fight test idioms relaxed (empty functions, fake thenables, deeply nested calls). **Scripts and config files** get Node globals and may use `console`.

Requires ESLint 10 and TypeScript 5.8–6.0. typescript-eslint does not support TypeScript 7 yet.

### TypeScript: what "strict" means here

Beyond `strict: true`:

- `exactOptionalPropertyTypes`: `{ a?: string }` does not accept `{ a: undefined }`.
- `noUncheckedIndexedAccess`: `arr[0]` and `record[key]` include `undefined`.
- `noPropertyAccessFromIndexSignature`: index signatures need `obj['key']`.
- `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, and no unused locals or parameters. Prefix a name with `_` to mark it as intentionally unused.
- `verbatimModuleSyntax`: type-only imports must use `import type`.
- `erasableSyntaxOnly`: no `enum`, `namespace` or constructor parameter properties. The source stays plain modern TypeScript that Node can run by stripping types.
- `noUncheckedSideEffectImports`: `import './setup.js'` must point to a file that exists.
- `types: []`: no `@types/*` package is loaded implicitly, so Node or test-runner globals can't leak into library code. Opt in per project, for example `"types": ["node"]` in the `tsconfig.json` that covers scripts. This matches TypeScript 6's default.
- `isolatedDeclarations` (in `lib`): exported functions need explicit return types, so declaration files are fast to build and never change by accident.

Module settings are `module: "preserve"` with `moduleResolution: "bundler"`: source is always ES modules and imports resolve the way tsdown/tsup resolve them, whether the package is `"type": "module"` or `"commonjs"`. The bundler builds the ESM and CJS output; `noEmit` is on. Relative imports may use `.js` extensions or none.

## How the config is tested

`npm test` runs ESLint and `tsc` against the projects in [`fixtures/`](./fixtures):

- `fixtures/lib` and `fixtures/react` are clean code and must pass with zero warnings.
- Every file in `fixtures/bad` and `fixtures/bad-decl` declares the exact error it must trigger (`// expect-eslint: no-console`, `// expect-ts: TS18048`), and the test fails if that error doesn't appear.

So a rule can't be loosened by accident: removing it breaks a fixture.

## Changing the config

1. Edit it, and add a fixture proving the new behaviour.
2. Run `npm run check`.
3. Open a PR with a [Conventional Commits](https://www.conventionalcommits.org/) title, for example `feat: enable unicorn/prefer-at` or `fix: allow this in getters`. PRs are squash-merged, so the title becomes the commit.
4. After merge, release-please opens a **release PR**. Merging it publishes to npm through [owvy/.github](https://github.com/owvy/.github)'s shared release workflow, using trusted publishing with no token.

Tightening a rule is a `feat:`; repos opt in by updating, then fix what it flags.

## License

MIT
