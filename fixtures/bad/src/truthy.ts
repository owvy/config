// expect-eslint: @typescript-eslint/strict-boolean-expressions
export function label(count: number): string {
	return count ? `${count} items` : 'empty';
}
