// expect-eslint: @typescript-eslint/no-explicit-any
export function parse(input: string): any {
	return JSON.parse(input);
}
