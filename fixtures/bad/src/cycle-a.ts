// expect-eslint: import-x/no-cycle
import { b } from './cycle-b.js';

export const a = (): number => b() + 1;
