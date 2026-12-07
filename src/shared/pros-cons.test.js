import { describe, expect, it } from 'vitest';
import { moveProsConsItem, normalizeProsConsItems } from './pros-cons';

describe( 'Pros and Cons helpers', () => {
	it( 'keeps only bounded, non-empty text items', () => {
		expect( normalizeProsConsItems( [ ' Fast ', '', 'Clear' ] ) ).toEqual( [
			'Fast',
			'Clear',
		] );
		expect(
			normalizeProsConsItems(
				Array.from( { length: 15 }, ( _, index ) => `${ index }` )
			)
		).toHaveLength( 10 );
	} );

	it( 'supports a fallback and immutable reordering', () => {
		expect( normalizeProsConsItems( [], 'Add an item' ) ).toEqual( [
			'Add an item',
		] );
		const original = [ 'One', 'Two', 'Three' ];
		expect( moveProsConsItem( original, 2, 0 ) ).toEqual( [
			'Three',
			'One',
			'Two',
		] );
		expect( original ).toEqual( [ 'One', 'Two', 'Three' ] );
	} );
} );
