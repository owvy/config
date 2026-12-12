import { describe, expect, it } from 'vitest';

import { area, first } from './index.js';

describe('fixture', () => {
	it('computes', () => {
		expect(area({ kind: 'square', side: 2 })).toBe(4);
		expect(first([1, 2])).toBe(1);
	});
});
