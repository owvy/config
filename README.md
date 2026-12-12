# owvy/config

Shared quality setup for every [owvy](https://github.com/owvy) package: one strict standard for TypeScript, ESLint and Prettier, defined once.

| Package                                               | What it does                                                                                                                     |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [`@owvy/tsconfig`](./packages/tsconfig)               | Strict TypeScript: `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `isolatedDeclarations` for library source, and more |
| [`@owvy/eslint-config`](./packages/eslint-config)     | Type-aware ESLint (`strictTypeChecked`), no `any`, safe promises, exhaustive switches, optional React hooks rules                |
| [`@owvy/prettier-config`](./packages/prettier-config) | Tabs, single quotes, 120 columns                                                                                                 |

## Use in a package

```sh
npm i -D typescript eslint prettier @owvy/tsconfig @owvy/eslint-config @owvy/prettier-config
```

```jsonc
// tsconfig.json
{ "extends": "@owvy/tsconfig/base.json", "include": ["src", "test", "*.ts"] } // *.ts = config files
```

```jsonc
// tsconfig.src.json (the published source)
{ "extends": "@owvy/tsconfig/lib.json", "include": ["src"], "exclude": ["src/**/*.test.*"] }
```

```js
// eslint.config.js
import { owvy } from '@owvy/eslint-config';

export default owvy({ tsconfigRootDir: import.meta.dirname }); // add `react: true` for React packages
```

```json
// package.json
{
  "prettier": "@owvy/prettier-config",
  "scripts": {
    "typecheck": "tsc -p tsconfig.src.json && tsc -p tsconfig.json",
    "lint": "eslint . --max-warnings=0 && prettier --check ."
  }
}
```

## How the configs are tested

`npm test` runs ESLint and `tsc` against the projects in [`fixtures/`](./fixtures):

- `fixtures/lib` and `fixtures/react` are clean code and must pass with zero warnings.
- Every file in `fixtures/bad` and `fixtures/bad-decl` declares the exact error it must trigger (`// expect-eslint: no-console`, `// expect-ts: TS18048`), and the test fails if that error doesn't appear.

So a rule can't be loosened by accident: removing it breaks a fixture.

## Changing a config

1. Edit the package, and add a fixture proving the new behaviour.
2. Run `npm run check`.
3. Open a PR with a [Conventional Commits](https://www.conventionalcommits.org/) title that names the package as the scope, for example `feat(eslint-config): enable unicorn/prefer-at`. PRs are squash-merged, so the title becomes the commit.
4. After merge, release-please opens or updates a **"Release"** PR with the version bumps and changelogs. Merging it publishes to npm through [owvy/.github](https://github.com/owvy/.github)'s shared release workflow, using trusted publishing with no token.

Versioning (while below 1.0): `fix:` is a patch, `feat:` is a minor, and a breaking change (`feat!:`) is also a minor. Tightening a rule is a `feat:`; repos opt in by updating, then fix what it flags.

## License

MIT
