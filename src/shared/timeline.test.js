import { describe, expect, it } from 'vitest';
import {
	createTimelineItem,
	moveTimelineItem,
	normalizeTimelineItems,
} from './timeline';

describe( 'timeline helpers', () => {
	it( 'normalizes and bounds timeline items', () => {
		const items = Array.from( { length: 14 }, ( _, index ) => ( {
			meta: `Item ${ index + 1 }`,
			title: 'Milestone',
			status: index === 0 ? 'current' : 'invalid',
		} ) );
		const normalized = normalizeTimelineItems( items );

		expect( normalized ).toHaveLength( 12 );
		expect( normalized[ 0 ].status ).toBe( 'current' );
		expect( normalized[ 1 ].status ).toBe( 'upcoming' );
	} );

	it( 'moves one item without mutating the source', () => {
		const source = [ { title: 'A' }, { title: 'B' }, { title: 'C' } ];
		const moved = moveTimelineItem( source, 2, 0 );

		expect( moved.map( ( item ) => item.title ) ).toEqual( [
			'C',
			'A',
			'B',
		] );
		expect( source.map( ( item ) => item.title ) ).toEqual( [
			'A',
			'B',
			'C',
		] );
	} );

	it( 'creates a complete editable item', () => {
		expect( createTimelineItem( 2 ) ).toMatchObject( {
			meta: 'Step 3',
			status: 'upcoming',
			linkLabel: '',
		} );
	} );
} );
