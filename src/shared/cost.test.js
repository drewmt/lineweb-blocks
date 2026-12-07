import { describe, expect, it } from 'vitest';
import { calculateCostTotals, normalizeCostItem } from './cost';

describe( 'Cost estimator helpers', () => {
	it( 'normalizes ranges and quantities', () => {
		expect(
			normalizeCostItem( { quantity: 2, minCost: 50, maxCost: 40 } )
		).toMatchObject( {
			quantity: 2,
			minimum: 50,
			maximum: 50,
		} );
	} );

	it( 'excludes disabled optional items', () => {
		expect(
			calculateCostTotals( [
				{ quantity: 2, minCost: 100, maxCost: 150 },
				{ optional: true, enabled: false, minCost: 500, maxCost: 500 },
			] )
		).toEqual( { minimum: 200, maximum: 300 } );
	} );
} );
