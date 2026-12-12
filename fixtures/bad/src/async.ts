// expect-eslint: @typescript-eslint/promise-function-async
export function fetchIt(): Promise<number> {
	return Promise.resolve(1);
}
