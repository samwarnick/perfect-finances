import { describe, expect, test } from 'bun:test';
import type { Budget, Transaction } from './db/schema';
import { statsForClosedMonth } from './stats';

const budget: Budget = {
	id: 1,
	createdAt: '2025-04-01 00:00:00',
	name: 'Expenses',
	amount: 280000,
	dailyTarget: 7500,
	month: '2025-04',
};

function transaction(amount: number, id: number): Transaction {
	return {
		id,
		createdAt: '2025-04-05 12:00:00',
		amount,
		notes: null,
		budget: 1,
	};
}

describe('statsForClosedMonth', () => {
	test('returns zeros without a budget', () => {
		expect(
			statsForClosedMonth(null, [transaction(1000, 1)], '2025-04'),
		).toEqual({
			spentSoFar: 0,
			currentBalance: 0,
			percentRemaining: '0',
			avgDailySpend: 0,
			dailyTarget: 0,
			projectedBalance: 0,
			projectedReward: 0,
			projectedSavings: 0,
		});
	});

	test('computes a closed month from its budget and transactions', () => {
		const stats = statsForClosedMonth(
			budget,
			[transaction(60000, 1), transaction(40000, 2)],
			'2025-04',
		);

		expect(stats.spentSoFar).toBe(100000);
		expect(stats.currentBalance).toBe(180000);
		expect(stats.percentRemaining).toBe('64');
		expect(stats.avgDailySpend).toBeCloseTo(100000 / 30);
		expect(stats.dailyTarget).toBe(7500);
		expect(stats.projectedBalance).toBe(180000);
		expect(stats.projectedReward).toBe(36000);
		expect(stats.projectedSavings).toBe(144000);
	});
});
