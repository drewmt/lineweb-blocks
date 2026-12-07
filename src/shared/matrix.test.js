import { describe, expect, it } from 'vitest';
import {
	matrixRowIsDifferent,
	moveMatrixRow,
	normalizeMatrixRows,
	normalizeOptionLabels,
	parseMatrixPaste,
} from './matrix';

describe( 'Decision Matrix helpers', () => {
	it( 'normalizes rows to the requested bounded option count', () => {
		expect(
			normalizeMatrixRows(
				[
					{
						id: 'a',
						feature: 'Support',
						values: [ 'Email', 'Phone' ],
					},
				],
				4
			)
		).toEqual( [
			{
				id: 'a',
				feature: 'Support',
				values: [ 'Email', 'Phone', '', '' ],
			},
		] );
	} );

	it( 'detects differences case-insensitively', () => {
		expect(
			matrixRowIsDifferent( {
				values: [ 'Included', ' included ', 'INCLUDED' ],
			} )
		).toBe( false );
		expect(
			matrixRowIsDifferent( {
				values: [ 'Email', 'Priority', 'Dedicated' ],
			} )
		).toBe( true );
	} );

	it( 'moves a row without mutating the original array', () => {
		const rows = [ { id: 'a' }, { id: 'b' }, { id: 'c' } ];
		const moved = moveMatrixRow( rows, 2, 0 );

		expect( moved.map( ( row ) => row.id ) ).toEqual( [ 'c', 'a', 'b' ] );
		expect( rows.map( ( row ) => row.id ) ).toEqual( [ 'a', 'b', 'c' ] );
	} );

	it( 'uses legacy labels and enforces two to five options', () => {
		expect(
			normalizeOptionLabels( [], [ 'One', 'Two', 'Three' ] )
		).toEqual( [ 'One', 'Two', 'Three' ] );
		expect( normalizeOptionLabels( [ 'Only' ] ) ).toEqual( [
			'Only',
			'Option 2',
		] );
		expect(
			normalizeOptionLabels( [ '1', '2', '3', '4', '5', '6' ] )
		).toHaveLength( 5 );
	} );

	it( 'imports tab-separated headers and rows', () => {
		const result = parseMatrixPaste(
			'Feature\tStarter\tGrowth\nSupport\tEmail\tPriority\nSeats\t2\t10'
		);
		expect( result.labels ).toEqual( [ 'Starter', 'Growth' ] );
		expect( result.rows[ 1 ].values ).toEqual( [ '2', '10' ] );
	} );

	it( 'supports quoted comma cells and rejects uneven rows', () => {
		const result = parseMatrixPaste(
			'Feature,Starter,Growth\nSupport,"Email, chat",Priority'
		);
		expect( result.rows[ 0 ].values[ 0 ] ).toBe( 'Email, chat' );
		expect( () =>
			parseMatrixPaste( 'Feature,A,B\nSupport,Email' )
		).toThrow();
	} );
} );
