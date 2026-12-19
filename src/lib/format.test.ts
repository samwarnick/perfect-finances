import { describe, expect, test } from 'bun:test';
import { formatAmount } from './format';

describe('formatAmount', () => {
	test.each([
		[0, '$0.00'],
		[5, '$0.05'],
		[123456, '$1,234.56'],
		[100000000, '$1,000,000.00'],
		[-50, '-$0.50'],
		[-123456, '-$1,234.56'],
	])('formats %i cents as %s', (amount, expected) => {
		expect(formatAmount(amount)).toBe(expected);
	});
});
