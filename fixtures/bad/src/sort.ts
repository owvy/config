// expect-eslint: @typescript-eslint/require-array-sort-compare
export const sorted = (values: readonly number[]): number[] => [...values].sort();
