import js from '@eslint/js';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const TESTS = ['**/*.test.{ts,tsx,mts,cts}', '**/*.test-d.{ts,tsx}', '**/test/**', '**/tests/**', '**/__tests__/**'];
const SCRIPTS = ['scripts/**', '*.config.{js,mjs,cjs,ts,mts}', '**/*.{js,mjs,cjs}'];

/**
 * owvy ESLint config: strict, type-aware, and the same everywhere.
 *
 * @param {import('./index.js').OwvyOptions} [options]
 * @returns {import('eslint').Linter.Config[]}
 */
export function owvy(options = {}) {
	const { react = false, ignores = [], tsconfigRootDir = process.cwd() } = options;

	return tseslint.config(
		{ ignores: ['dist', 'build', 'coverage', 'node_modules', '**/*.d.ts', ...ignores] },

		js.configs.recommended,
		...tseslint.configs.strictTypeChecked,
		...tseslint.configs.stylisticTypeChecked,
		{
			languageOptions: {
				parserOptions: {
					projectService: { allowDefaultProject: ['*.config.{js,mjs,cjs,ts,mts}'] },
					tsconfigRootDir,
				},
			},
			linterOptions: { reportUnusedDisableDirectives: 'error' },
			rules: {
				// Types
				'@typescript-eslint/no-explicit-any': 'error',
				'@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
				'@typescript-eslint/consistent-type-exports': 'error',
				'@typescript-eslint/switch-exhaustiveness-check': [
					'error',
					{ considerDefaultExhaustiveForUnions: true, requireDefaultForNonUnion: true },
				],
				'@typescript-eslint/no-unused-vars': [
					'error',
					{ argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' },
				],
				'@typescript-eslint/ban-ts-comment': ['error', { 'ts-expect-error': 'allow-with-description' }],

				// Promises
				'@typescript-eslint/promise-function-async': 'error',
				'@typescript-eslint/return-await': ['error', 'in-try-catch'],

				// Plain JS hygiene
				eqeqeq: ['error', 'always', { null: 'ignore' }],
				'no-console': 'error',
				'no-param-reassign': 'error',
				'prefer-const': 'error',
				'object-shorthand': 'error',
			},
		},

		...(react
			? [
					{
						files: ['**/*.{ts,tsx}'],
						extends: [reactHooks.configs.flat.recommended],
					},
				]
			: []),

		// Tests: keep type safety, relax the rules that fight test idioms.
		{
			files: TESTS,
			rules: {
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
				...(react ? { 'react-hooks/immutability': 'off' } : {}),
			},
		},

		// Scripts and config files run in Node and may log.
		{
			files: SCRIPTS,
			languageOptions: { globals: globals.node },
			rules: { 'no-console': 'off' },
		},
		{ files: ['**/*.{js,mjs,cjs}'], ...tseslint.configs.disableTypeChecked },
		{ files: ['**/*.cjs'], rules: { '@typescript-eslint/no-require-imports': 'off' } },
	);
}

export default owvy;
