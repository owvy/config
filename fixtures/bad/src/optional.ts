// expect-ts: TS2375
type Options = { name?: string };
const undef: string | undefined = undefined;
export const options: Options = { name: undef };
