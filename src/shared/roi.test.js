import { describe, expect, it } from 'vitest';
import {
	calculateRoi,
	clampNumber,
	formatAmount,
	formatPayback,
	formatPercent,
} from './roi';

describe( 'ROI helpers', () => {
	it( 'calculates cost, value, net return, ROI, and payback', () => {
		expect( calculateRoi( 2500, 4200, 3000, 12 ) ).toEqual( {
			totalCost: 33000,
			totalValue: 50400,
			netReturn: 17400,
			roi: 52.72727272727272,
			paybackMonths: 1.7647058823529411,
		} );
	} );

	it( 'reports no payback when recurring value does not exceed cost', () => {
		expect( calculateRoi( 5000, 4000, 3000, 12 ).paybackMonths ).toBeNull();
	} );

	it( 'avoids division by zero when the total cost is zero', () => {
		expect( calculateRoi( 0, 1000, 0, 12 ).roi ).toBe( 0 );
	} );

	it( 'clamps numeric input and falls back for invalid values', () => {
		expect( clampNumber( '240', 1, 120, 12 ) ).toBe( 120 );
		expect( clampNumber( 'invalid', 1, 120, 12 ) ).toBe( 12 );
	} );

	it( 'formats signed amounts with either currency position', () => {
		expect( formatAmount( -1200, '€', 'before' ) ).toBe( '−€1,200' );
		expect( formatAmount( -1200, '€', 'after' ) ).toBe( '−1,200\u00a0€' );
	} );

	it( 'formats percentage and unavailable payback output', () => {
		expect( formatPercent( 52.727 ) ).toBe( '52.7%' );
		expect( formatPayback( null, 'Not reached' ) ).toBe( 'Not reached' );
	} );
} );
