# @owvy/tsconfig

Strict TypeScript configs shared by every owvy package.

```sh
npm i -D typescript @owvy/tsconfig   # TypeScript 5.8 or newer
```

| Config                          | Use for                                                |
| ------------------------------- | ------------------------------------------------------ |
| `@owvy/tsconfig/base.json`      | Tests, examples, scripts, apps                         |
| `@owvy/tsconfig/lib.json`       | Library source (`src/`): base + `isolatedDeclarations` |
| `@owvy/tsconfig/react.json`     | React tests, examples, apps: base + DOM + JSX          |
| `@owvy/tsconfig/react-lib.json` | React library source                                   |

## Recommended setup for a library

Two files, so that `isolatedDeclarations` applies to the published source only:

```jsonc
// tsconfig.json — everything (tests, examples, config files)
{ "extends": "@owvy/tsconfig/base.json", "include": ["src", "test", "examples", "*.ts"] }
```

```jsonc
// tsconfig.src.json — the published source
{ "extends": "@owvy/tsconfig/lib.json", "include": ["src"], "exclude": ["src/**/*.test.*"] }
```

```json
"typecheck": "tsc -p tsconfig.src.json && tsc -p tsconfig.json"
```

## What "strict" means here

Beyond `strict: true`:

- `exactOptionalPropertyTypes`: `{ a?: string }` does not accept `{ a: undefined }`.
- `noUncheckedIndexedAccess`: `arr[0]` and `record[key]` include `undefined`.
- `noPropertyAccessFromIndexSignature`: index signatures need `obj['key']`.
- `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, and no unused locals or parameters. Prefix a name with `_` to mark it as intentionally unused.
- `verbatimModuleSyntax`: type-only imports must use `import type`.
- `erasableSyntaxOnly`: no `enum`, `namespace` or constructor parameter properties. The source stays plain modern TypeScript that Node can run by stripping types.
- `noUncheckedSideEffectImports`: `import './setup.js'` must point to a file that exists.
- `isolatedDeclarations` (in `lib`): exported functions need explicit return types, so declaration files are fast to build and never change by accident.

Module settings are `module: "preserve"` with `moduleResolution: "bundler"`: source is always ES modules and imports resolve the way tsdown/tsup resolve them, whether the package is `"type": "module"` or `"commonjs"`. The bundler builds the ESM and CJS output; `noEmit` is on. Relative imports may use `.js` extensions or none.
