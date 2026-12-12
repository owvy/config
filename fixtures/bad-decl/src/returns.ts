// expect-ts: TS9007
export function noReturnType(items: readonly number[]) {
	return items.map((n) => ({ n, double: n * 2 }));
}
