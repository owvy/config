// expect-eslint: perfectionist/sort-imports
import { b } from './cycle-b.js';
import { log } from './console.js';

export const both = [b, log];
