import { describe, expect, it } from 'vitest';
import { clampComparisonPosition, comparisonRatio } from './before-after';

describe( 'before and after helpers', () => {
	it( 'keeps the handle inside a usable range', () => {
		expect( clampComparisonPosition( -5 ) ).toBe( 10 );
		expect( clampComparisonPosition( 52.4 ) ).toBe( 52 );
		expect( clampComparisonPosition( 120 ) ).toBe( 90 );
		expect( clampComparisonPosition( 'invalid' ) ).toBe( 50 );
	} );

	it( 'accepts only supported aspect ratios', () => {
		expect( comparisonRatio( '4-3' ) ).toBe( '4-3' );
		expect( comparisonRatio( 'portrait' ) ).toBe( '16-9' );
	} );
} );
