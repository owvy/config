import comments from '@eslint-community/eslint-plugin-eslint-comments/configs';
import js from '@eslint/js';
import eslintReact from '@eslint-react/eslint-plugin';
import vitest from '@vitest/eslint-plugin';
import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript';
import importX from 'eslint-plugin-import-x';
import jsdoc from 'eslint-plugin-jsdoc';
import perfectionist from 'eslint-plugin-perfectionist';
import reactHooks from 'eslint-plugin-react-hooks';
import regexp from 'eslint-plugin-regexp';
import sonarjs from 'eslint-plugin-sonarjs';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const TS = ['**/*.{ts,tsx,mts,cts}'];
const TESTS = ['**/*.test.{ts,tsx,mts,cts}', '**/*.test-d.{ts,tsx}', '**/test/**', '**/tests/**', '**/__tests__/**'];
const NODE_FILES = ['scripts/**', '*.config.{js,mjs,cjs,ts,mts}', '**/*.{js,mjs,cjs}'];
const SETUP = ['**/*.setup.{ts,tsx,js,mjs}', '**/vitest.setup.*', '**/setupTests.*'];
const DEV_FILES = [...TESTS, ...SETUP, ...NODE_FILES, 'examples/**', 'fixtures/**', 'test-dist/**'];

/**
 * owvy ESLint config: strict, type-aware, and the same everywhere.
 *
 * @param {import('./index.js').OwvyOptions} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function owvy(options = {}) {
	const {
		react = false,
		ignores = [],
		tsconfigRootDir = process.cwd(),
		publicApi = ['src/index.ts', 'src/index.tsx'],
	} = options;

	return tseslint.config(
		{ ignores: ['dist', 'build', 'coverage', 'node_modules', '**/*.d.ts', ...ignores] },

		// ── Core: JS + typescript-eslint strictest ──────────────────────────────
		js.configs.recommended,
		...tseslint.configs.strictTypeChecked,
		...tseslint.configs.stylisticTypeChecked,
		{
			languageOptions: {
				parserOptions: {
					// TypeScript config files (*.config.ts) belong in tsconfig.json's `include`.
					projectService: { allowDefaultProject: ['*.config.{js,mjs,cjs}'] },
					tsconfigRootDir,
				},
			},
			linterOptions: { reportUnusedDisableDirectives: 'error', reportUnusedInlineConfigs: 'error' },
			rules: {
				'@typescript-eslint/no-explicit-any': 'error',
				'@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
				'@typescript-eslint/consistent-type-exports': 'error',
				'@typescript-eslint/no-import-type-side-effects': 'error',
				'@typescript-eslint/switch-exhaustiveness-check': [
					'error',
					{ considerDefaultExhaustiveForUnions: true, requireDefaultForNonUnion: true },
				],
				'@typescript-eslint/no-unused-vars': [
					'error',
					{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
				],
				'@typescript-eslint/ban-ts-comment': ['error', { 'ts-expect-error': 'allow-with-description' }],
				'@typescript-eslint/promise-function-async': 'error',
				'@typescript-eslint/return-await': ['error', 'in-try-catch'],
				'@typescript-eslint/prefer-readonly': 'error',
				'@typescript-eslint/method-signature-style': 'error',
				'@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
				// `if (count)` is false for 0 and `if (name)` for '': say what you mean.
				'@typescript-eslint/strict-boolean-expressions': [
					'error',
					{ allowString: false, allowNumber: false, allowNullableObject: true },
				],
				// `[10, 9, 1].sort()` sorts as strings: [1, 10, 9].
				'@typescript-eslint/require-array-sort-compare': ['error', { ignoreStringArrays: true }],
				// `x as Foo` that narrows is an unchecked claim; use a type guard or `satisfies`.
				'@typescript-eslint/no-unsafe-type-assertion': 'error',
				'@typescript-eslint/consistent-type-assertions': [
					'error',
					{ assertionStyle: 'as', objectLiteralTypeAssertions: 'never' },
				],
				'@typescript-eslint/no-shadow': 'error',
				'@typescript-eslint/no-loop-func': 'error',
				'@typescript-eslint/default-param-last': 'error',
				'@typescript-eslint/no-useless-empty-export': 'error',

				eqeqeq: ['error', 'always', { null: 'ignore' }],
				'no-console': 'error',
				'no-param-reassign': 'error',
				'prefer-const': 'error',
				'object-shorthand': 'error',
				'prefer-template': 'error',
				'no-implicit-coercion': 'error',
				// Bug patterns not covered by eslint:recommended:
				'array-callback-return': ['error', { checkForEach: true }],
				'no-promise-executor-return': 'error',
				'no-self-compare': 'error',
				'no-template-curly-in-string': 'error',
				'no-unmodified-loop-condition': 'error',
				'no-unreachable-loop': 'error',
				'no-constructor-return': 'error',
				'no-return-assign': ['error', 'always'],
				'no-sequences': ['error', { allowInParentheses: false }],
				'no-useless-concat': 'error',
				'no-useless-rename': 'error',
				'no-new-wrappers': 'error',
				'no-extend-native': 'error',
				'no-eval': 'error',
				'no-new-func': 'error',
				'no-var': 'error',
				'prefer-object-has-own': 'error',
				'default-case-last': 'error',
				'logical-assignment-operators': ['error', 'always', { enforceForIfStatements: true }],
				curly: ['error', 'all'],
			},
		},

		// ── Modern JS best practices (unicorn) ──────────────────────────────────
		unicorn.configs.recommended,
		{
			rules: {
				// Too noisy or at odds with TypeScript idioms:
				'unicorn/prevent-abbreviations': 'off', // `e`, `ctx`, `args`, `props` are fine
				'unicorn/name-replacements': 'off', // same, under its newer name
				'unicorn/no-asterisk-prefix-in-documentation-comments': 'off', // conflicts with standard JSDoc
				'unicorn/consistent-boolean-name': 'off',
				'unicorn/no-unreadable-object-destructuring': 'off', // `{ args: [id] }` is fine
				'unicorn/no-await-expression-member': 'off', // `(await res).json()` is fine
				'unicorn/import-style': 'off',
				'unicorn/no-this-outside-of-class': 'off', // `this` in object-literal getters/methods is valid JS
				'unicorn/no-null': 'off', // null is a legitimate value (fallbacks, React)
				'unicorn/no-useless-undefined': 'off', // conflicts with explicit `return undefined` / optional args
				'unicorn/no-array-callback-reference': 'off', // `.filter(isFoo)` is idiomatic with type guards
				'unicorn/no-array-reduce': 'off',
				'unicorn/prefer-top-level-await': 'off', // libraries ship CJS too
				'unicorn/no-negated-condition': 'off',
				'unicorn/single-line-block-comment-style': 'off', // `/** Short doc. */` is standard
				'unicorn/filename-case': ['error', { cases: { kebabCase: true, camelCase: true, pascalCase: true } }],
			},
		},

		// ── Imports: correctness (import-x) + order (perfectionist) ─────────────
		importX.flatConfigs.recommended,
		importX.flatConfigs.typescript,
		{
			settings: {
				'import-x/resolver-next': [createTypeScriptImportResolver({ alwaysTryTypes: true })],
			},
			rules: {
				'import-x/no-cycle': 'error',
				'import-x/no-self-import': 'error',
				'import-x/no-useless-path-segments': 'error',
				'import-x/no-duplicates': ['error', { 'prefer-inline': true }],
				'import-x/no-mutable-exports': 'error',
				'import-x/first': 'error',
				'import-x/newline-after-import': 'error',
				'import-x/no-extraneous-dependencies': ['error', { devDependencies: DEV_FILES }],
				// Named exports only: default exports break CJS interop (`require(x).default`) and rename freely.
				'import-x/no-default-export': 'error',
				// TypeScript already checks these, and they are slow:
				'import-x/named': 'off',
				'import-x/namespace': 'off',
				'import-x/default': 'off',
				'import-x/no-named-as-default-member': 'off',
				'import-x/no-unresolved': 'off',
			},
		},
		{
			plugins: { perfectionist },
			rules: {
				'perfectionist/sort-imports': ['error', { type: 'natural', newlinesBetween: 1 }],
				'perfectionist/sort-named-imports': ['error', { type: 'natural' }],
				'perfectionist/sort-named-exports': ['error', { type: 'natural' }],
				'perfectionist/sort-exports': ['error', { type: 'natural' }],
			},
		},

		// ── Complexity and bug patterns (sonarjs) ───────────────────────────────
		sonarjs.configs.recommended,
		{
			rules: {
				'sonarjs/cognitive-complexity': ['error', 15],
				// Duplicates of TypeScript / typescript-eslint checks:
				'sonarjs/no-unused-vars': 'off',
				'sonarjs/unused-import': 'off',
				'sonarjs/deprecation': 'off',
				'sonarjs/function-return-type': 'off',
				'sonarjs/different-types-comparison': 'off',
				'sonarjs/no-redundant-type-constituents': 'off',
				'sonarjs/prefer-nullish-coalescing': 'off',
				'sonarjs/no-fallthrough': 'off',
				// Policy, not quality:
				'sonarjs/todo-tag': 'off',
				'sonarjs/fixme-tag': 'off',
			},
		},

		// ── Regular expressions ─────────────────────────────────────────────────
		regexp.configs['flat/recommended'],

		// ── eslint-disable comments must be specific and explained ──────────────
		comments.recommended,
		{
			rules: {
				'@eslint-community/eslint-comments/require-description': 'error',
				'@eslint-community/eslint-comments/no-unlimited-disable': 'error',
				'@eslint-community/eslint-comments/disable-enable-pair': ['error', { allowWholeFile: true }],
			},
		},

		// ── Public API documentation (jsdoc), entry files only ──────────────────
		{
			files: publicApi,
			plugins: { jsdoc },
			settings: { jsdoc: { mode: 'typescript' } },
			rules: {
				'jsdoc/require-jsdoc': [
					'error',
					{
						publicOnly: true,
						require: { FunctionDeclaration: true, ClassDeclaration: true },
						contexts: ['TSInterfaceDeclaration', 'TSTypeAliasDeclaration'],
					},
				],
				'jsdoc/require-description': 'error',
				'jsdoc/check-alignment': 'error',
				'jsdoc/check-tag-names': ['error', { definedTags: ['internal'] }],
				'jsdoc/no-types': 'error',
				'jsdoc/no-blank-blocks': 'error',
			},
		},

		// ── React ───────────────────────────────────────────────────────────────
		...(react
			? [
					{ files: TS, extends: [reactHooks.configs.flat.recommended] },
					{ files: TS, ...eslintReact.configs['strict-type-checked'] },
					{
						files: TS,
						rules: {
							// React 19-only APIs; owvy libraries also support React 18.
							'@eslint-react/no-use-context': 'off',
							'@eslint-react/no-context-provider': 'off',
							'@eslint-react/no-forward-ref': 'off',
						},
					},
				]
			: []),

		// ── Tests: same type safety, relax rules that fight test idioms ─────────
		{
			files: [...TESTS, ...SETUP],
			...vitest.configs.recommended,
			rules: {
				...vitest.configs.recommended.rules,
				'vitest/no-focused-tests': 'error',
				'vitest/no-disabled-tests': 'error',
				'vitest/expect-expect': ['error', { assertFunctionNames: ['expect', 'expectTypeOf', 'assertType', 'assert*'] }],
				'vitest/valid-title': 'off',
				'vitest/no-conditional-expect': 'error',
				'vitest/no-conditional-in-test': 'error',
				'vitest/no-standalone-expect': 'error',
				'vitest/require-to-throw-message': 'error',
				'vitest/prefer-strict-equal': 'error', // toEqual ignores undefined properties and class types

				'@typescript-eslint/no-empty-function': 'off',
				'@typescript-eslint/no-non-null-assertion': 'off',
				'@typescript-eslint/no-unsafe-return': 'off',
				'@typescript-eslint/only-throw-error': 'off',
				'@typescript-eslint/prefer-promise-reject-errors': 'off',
				'@typescript-eslint/promise-function-async': 'off',
				'@typescript-eslint/require-await': 'off',
				'@typescript-eslint/no-confusing-void-expression': 'off',
				'@typescript-eslint/no-extraneous-class': 'off',
				'@typescript-eslint/consistent-type-definitions': 'off',
				'@typescript-eslint/prefer-readonly': 'off',
				'@typescript-eslint/no-unsafe-type-assertion': 'off', // fixtures and partial mocks
				'unicorn/consistent-function-scoping': 'off',
				'unicorn/max-nested-calls': 'off', // expect(fn(arg))() is normal in tests
				'unicorn/no-thenable': 'off', // tests build fake thenables on purpose
				'unicorn/no-global-object-property-assignment': 'off', // setup files patch globals
				'sonarjs/void-use': 'off', // `void expr` marks values used only for type checks
				'@typescript-eslint/no-meaningless-void-operator': 'off',
				...(react ? { '@eslint-react/dom-no-missing-button-type': 'off' } : {}),
				'unicorn/no-useless-promise-resolve-reject': 'off',
				'unicorn/error-message': 'off',
				'sonarjs/no-nested-functions': 'off',
				'sonarjs/no-identical-functions': 'off',
				'sonarjs/cognitive-complexity': 'off',
				'sonarjs/assertions-in-tests': 'off', // covered by vitest/expect-expect
				'sonarjs/no-dead-store': 'off',
				...(react ? { 'react-hooks/immutability': 'off' } : {}),
			},
		},

		// Type tests assert with expectTypeOf inside callbacks, which expect-expect can't see.
		{ files: ['**/*.test-d.{ts,tsx}'], rules: { 'vitest/expect-expect': 'off' } },

		// ── Scripts and config files run in Node and may log ────────────────────
		{
			files: NODE_FILES,
			languageOptions: { globals: globals.node },
			rules: { 'no-console': 'off', 'unicorn/no-process-exit': 'off' },
		},
		// Tools load these files through their default export.
		{
			files: [...NODE_FILES, '**/*.config.*', '**/*.stories.{ts,tsx}', '.storybook/**'],
			rules: { 'import-x/no-default-export': 'off' },
		},
		{ files: ['**/*.{js,mjs,cjs}'], ...tseslint.configs.disableTypeChecked },
		{
			files: ['**/*.cjs'],
			rules: { '@typescript-eslint/no-require-imports': 'off', 'unicorn/prefer-module': 'off' },
		},
	);
}
