import { describe, expect, it } from 'vitest';
import { calculateChecklistProgress } from './checklist';

describe( 'Readiness checklist progress', () => {
	it( 'returns a bounded percentage from default item state', () => {
		expect(
			calculateChecklistProgress( [
				{ defaultChecked: true },
				{ defaultChecked: false },
				{ defaultChecked: true },
			] )
		).toEqual( { total: 3, completed: 2, percent: 67 } );
	} );

	it( 'handles an empty checklist', () => {
		expect( calculateChecklistProgress( [] ) ).toEqual( {
			total: 0,
			completed: 0,
			percent: 0,
		} );
	} );
} );
