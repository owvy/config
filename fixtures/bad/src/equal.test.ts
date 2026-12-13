// expect-eslint: vitest/prefer-strict-equal
import { expect, it } from 'vitest';

it('compares', () => {
	expect({ a: 1 }).toEqual({ a: 1 });
});
