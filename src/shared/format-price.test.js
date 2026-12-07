import { describe, expect, it } from 'vitest';
import { calculateAnnualSavings, formatPrice } from './format-price';

describe( 'formatPrice', () => {
	it( 'places the currency before a numeric price', () => {
		expect( formatPrice( '29', '€' ) ).toBe( '€29' );
	} );

	it( 'places the currency after a numeric price with a non-breaking space', () => {
		expect( formatPrice( '29,90', '€', 'after' ) ).toBe( '29,90\u00a0€' );
	} );

	it( 'keeps short text prices free of a currency prefix', () => {
		expect( formatPrice( 'Custom', '€' ) ).toBe( 'Custom' );
	} );

	it( 'falls back to Custom for an empty price', () => {
		expect( formatPrice( '', '$' ) ).toBe( 'Custom' );
	} );

	it( 'does not treat unbounded numeric input as a price', () => {
		expect( formatPrice( '1234567890', '$' ) ).toBe( '1234567890' );
	} );
} );

describe( 'calculateAnnualSavings', () => {
	it( 'returns savings only when the annual total is lower', () => {
		expect( calculateAnnualSavings( '29', '290' ) ).toBe( 58 );
		expect( calculateAnnualSavings( '29', '400' ) ).toBeNull();
		expect( calculateAnnualSavings( 'Custom', '290' ) ).toBeNull();
	} );
} );
