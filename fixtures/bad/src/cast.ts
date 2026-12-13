// expect-eslint: @typescript-eslint/no-unsafe-type-assertion
interface User {
	readonly name: string;
}

export function asUser(value: object): User {
	return value as User;
}
