import { describe, expect, test } from 'bun:test';
import {
	daysInMonth,
	monthLabel,
	monthOfTimestamp,
	monthRange,
	previousMonth,
} from './months';

describe('months', () => {
	test('previousMonth crosses year boundaries', () => {
		expect(previousMonth('2025-01')).toBe('2024-12');
		expect(previousMonth('2025-03')).toBe('2025-02');
	});

	test('monthLabel uses the app timezone', () => {
		expect(monthLabel('2026-03')).toBe('March 2026');
	});

	test('monthRange bounds the month in UTC across DST', () => {
		expect(monthRange('2025-03')).toEqual({
			start: '2025-03-01 05:00:00',
			end: '2025-04-01 03:59:59',
		});
	});

	test('monthOfTimestamp converts UTC timestamps to app months', () => {
		expect(monthOfTimestamp('2025-03-01 04:30:00')).toBe('2025-02');
		expect(monthOfTimestamp('2025-03-01 05:00:00')).toBe('2025-03');
	});

	test.each([
		['2024-02', 29],
		['2025-02', 28],
		['2025-04', 30],
	])('daysInMonth(%s) is %i', (month, expected) => {
		expect(daysInMonth(month)).toBe(expected);
	});
});
