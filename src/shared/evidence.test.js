import { describe, expect, it } from 'vitest';
import { evidenceWarnings } from './evidence';

describe( 'Evidence warnings', () => {
	it( 'flags missing evidence metadata', () => {
		expect(
			evidenceWarnings( {}, new Date( '2026-08-05T00:00:00Z' ) )
		).toEqual( [
			'missingSourceLabel',
			'missingSourceUrl',
			'missingReviewedDate',
		] );
	} );

	it( 'accepts a current web source and flags stale reviews', () => {
		const current = {
			sourceLabel: 'Methodology',
			sourceUrl: 'https://example.com/method',
			reviewedDate: '2026-07-01',
		};
		expect(
			evidenceWarnings( current, new Date( '2026-08-05T00:00:00Z' ) )
		).toEqual( [] );
		expect(
			evidenceWarnings(
				{ ...current, reviewedDate: '2024-01-01' },
				new Date( '2026-08-05T00:00:00Z' )
			)
		).toContain( 'staleReviewedDate' );
	} );
} );
