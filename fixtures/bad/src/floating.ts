// expect-eslint: @typescript-eslint/no-floating-promises
export async function save(): Promise<void> {}
export function run(): void {
	save();
}
