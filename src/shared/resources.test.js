import { describe, expect, it } from 'vitest';
import {
	collectResourceCategories,
	normalizeResourceCategory,
	resourceMatches,
} from './resources';

describe( 'Resource Library helpers', () => {
	it( 'normalizes and deduplicates categories', () => {
		expect( normalizeResourceCategory( '  Case   studies ' ) ).toBe(
			'Case studies'
		);
		expect(
			collectResourceCategories( [
				{ category: 'Guides' },
				{ category: 'Policies' },
				{ category: 'Guides' },
			] )
		).toEqual( [ 'Guides', 'Policies' ] );
	} );

	it( 'matches both category and free-text filters', () => {
		const resource = {
			title: 'Launch checklist',
			description: 'Steps before publishing',
			category: 'Guides',
			format: 'PDF',
		};
		expect( resourceMatches( resource, 'publish', 'Guides' ) ).toBe( true );
		expect( resourceMatches( resource, 'pdf', 'Guides' ) ).toBe( true );
		expect( resourceMatches( resource, 'publish', 'Policies' ) ).toBe(
			false
		);
	} );
} );
