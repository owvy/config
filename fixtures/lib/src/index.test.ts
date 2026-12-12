import { area, first } from './index.js';

const results: unknown[] = [area({ kind: 'square', side: 2 }), first([1, 2])];
const noop = (): void => {};
noop();
export { results };
