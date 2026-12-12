# @owvy/eslint-config

Strict, type-aware ESLint for every owvy package. One line per repo.

```sh
npm i -D eslint typescript @owvy/eslint-config
```

```js
// eslint.config.js
import { owvy } from '@owvy/eslint-config';

export default owvy({ tsconfigRootDir: import.meta.dirname });
// React package:
// export default owvy({ react: true, tsconfigRootDir: import.meta.dirname });
```

Extend it like any flat config:

```js
export default [...owvy({ tsconfigRootDir: import.meta.dirname }), { rules: { 'no-console': 'off' } }];
```

## What's in it

- `@eslint/js` recommended, plus typescript-eslint **`strictTypeChecked`** and **`stylisticTypeChecked`**.
- **No `any`**, and the `no-unsafe-*` rules that stop `any` from spreading.
- **Promises:** no floating or misused promises; promise-returning functions must be `async`.
- **Exhaustive `switch`** over unions.
- **Imports:** `import type` / inline `type` imports enforced (pairs with `verbatimModuleSyntax`).
- `eqeqeq`, `no-console` in source, `no-param-reassign`, `prefer-const`.
- Unused variables are errors, except names starting with `_`.
- `@ts-expect-error` needs a description, `@ts-ignore` is banned, and unused disable comments are errors.
- **React (`react: true`):** `eslint-plugin-react-hooks` recommended rules.
- **Tests** (`*.test.ts`, `*.test-d.ts`, `test/`): the same type safety, with the rules that fight test idioms relaxed (empty functions, non-null assertions, throwing literals).
- **Scripts and config files:** Node globals, and `console` allowed.

Requires ESLint 10 and TypeScript 5.4–6.0. typescript-eslint does not support TypeScript 7 yet.
