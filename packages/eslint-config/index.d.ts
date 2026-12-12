import type { Linter } from 'eslint';

export interface OwvyOptions {
	/** Enable React hooks rules for .ts/.tsx files. Default: false. */
	readonly react?: boolean;
	/** Extra glob patterns to ignore (dist, build, coverage and node_modules are always ignored). */
	readonly ignores?: readonly string[];
	/** Directory containing tsconfig.json. Default: process.cwd(). Pass `import.meta.dirname`. */
	readonly tsconfigRootDir?: string;
	/** Files whose exports need JSDoc (the public API). Default: ['src/index.ts', 'src/index.tsx']. */
	readonly publicApi?: readonly string[];
}

export declare function owvy(options?: OwvyOptions): Linter.Config[];
export default owvy;
