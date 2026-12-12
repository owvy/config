// expect-ts: TS18048
export function firstLength(items: readonly string[]): number {
	const item = items[0];
	return item.length;
}
