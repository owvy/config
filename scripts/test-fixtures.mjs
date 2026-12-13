// Proves the shared configs work: good fixtures must pass cleanly; every file in
// fixtures/bad must fail with the exact ESLint rule / TS error it declares.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

// Fixtures import the package by name (`@owvy/config/eslint`, `@owvy/config/tsconfig/...`),
// exactly like a consumer. Link the repo into node_modules so those imports resolve to this checkout.
const link = join(root, 'node_modules', '@owvy', 'config');
mkdirSync(dirname(link), { recursive: true });
rmSync(link, { recursive: true, force: true });
symlinkSync(root, link, 'dir');
const bin = (name) => join(root, 'node_modules', '.bin', name);
let failures = 0;

function run(cmd, args, cwd) {
	try {
		return { ok: true, out: execFileSync(bin(cmd), args, { cwd, encoding: 'utf8', stdio: 'pipe' }) };
	} catch (error) {
		return { ok: false, out: `${error.stdout ?? ''}${error.stderr ?? ''}` };
	}
}

function check(label, passed, detail = '') {
	console.log(`${passed ? '✓' : '✗'} ${label}`);
	if (!passed) {
		failures++;
		if (detail) console.log(detail.trim().replace(/^/gm, '    '));
	}
}

// ---- good fixtures ---------------------------------------------------------
for (const name of ['lib', 'react']) {
	const dir = join(root, 'fixtures', name);
	for (const tsconfig of ['tsconfig.json', 'tsconfig.src.json'].filter((f) => existsSync(join(dir, f)))) {
		const r = run('tsc', ['-p', tsconfig], dir);
		check(`${name}: tsc -p ${tsconfig} passes`, r.ok, r.out);
	}
	const lint = run('eslint', ['.', '--max-warnings=0'], dir);
	check(`${name}: eslint passes`, lint.ok, lint.out);
}

// ---- bad fixtures ----------------------------------------------------------
// `bad-decl` is separate: tsc only reports isolatedDeclarations errors when a project has no other errors.
for (const fixture of ['bad', 'bad-decl']) {
	const badDir = join(root, 'fixtures', fixture);
	const lint = run('eslint', ['src', '--format', 'json'], badDir);
	const lintResults = JSON.parse(lint.out.slice(lint.out.indexOf('[')));
	const tsc = run('tsc', ['-p', 'tsconfig.json', '--pretty', 'false'], badDir);

	for (const file of readdirSync(join(badDir, 'src')).sort()) {
		const source = readFileSync(join(badDir, 'src', file), 'utf8');
		const expectEslint = [...source.matchAll(/expect-eslint: (\S+)/g)].map((m) => m[1]);
		const expectTs = [...source.matchAll(/expect-ts: (TS\d+)/g)].map((m) => m[1]);
		if (expectEslint.length === 0 && expectTs.length === 0) continue;

		const result = lintResults.find((r) => r.filePath.endsWith(`/src/${file}`));
		const rules = new Set((result?.messages ?? []).map((m) => m.ruleId));
		for (const rule of expectEslint) {
			check(
				`${fixture}/${file}: eslint reports ${rule}`,
				rules.has(rule),
				`got: ${[...rules].join(', ') || 'nothing'}`,
			);
		}
		const pattern = new RegExp(`src/${file.replace('.', '\\.')}\\(\\d+,\\d+\\): error (TS\\d+)`, 'g');
		const tsCodes = new Set([...tsc.out.matchAll(pattern)].map((m) => m[1]));
		for (const code of expectTs) {
			check(
				`${fixture}/${file}: tsc reports ${code}`,
				tsCodes.has(code),
				`got: ${[...tsCodes].join(', ') || 'nothing'}`,
			);
		}
	}
}

console.log(failures === 0 ? '\nAll fixture checks passed.' : `\n${failures} fixture check(s) failed.`);
process.exit(failures === 0 ? 0 : 1);
