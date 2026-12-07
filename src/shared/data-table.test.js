import { describe, expect, it } from 'vitest';
import {
	filterDataTableRows,
	normalizeDataTable,
	parseDataTablePaste,
	sortDataTableRows,
} from './data-table';

describe( 'Data Table helpers', () => {
	it( 'normalizes bounded columns, rows, and cell lengths', () => {
		const table = normalizeDataTable( [ 'Name' ], [ [ 'Alpha' ] ] );
		expect( table.columns ).toEqual( [ 'Name', 'Column 2' ] );
		expect( table.rows ).toEqual( [ [ 'Alpha', '' ] ] );
		expect(
			normalizeDataTable(
				Array.from( { length: 12 }, ( _, index ) => `${ index }` ),
				[]
			).columns
		).toHaveLength( 8 );
	} );

	it( 'imports tab, comma, and semicolon separated tables safely', () => {
		expect(
			parseDataTablePaste( 'Name\tStatus\nAlpha\tReady' ).rows[ 0 ]
		).toEqual( [ 'Alpha', 'Ready' ] );
		expect(
			parseDataTablePaste( 'Name,Note\nAlpha,"Fast, clear"' ).rows[ 0 ]
		).toEqual( [ 'Alpha', 'Fast, clear' ] );
		expect(
			parseDataTablePaste( 'Name;Status\nAlpha;Ready' ).columns
		).toEqual( [ 'Name', 'Status' ] );
	} );

	it( 'rejects uneven, unclosed, and oversized input', () => {
		expect( () => parseDataTablePaste( 'Name,Status\nAlpha' ) ).toThrow();
		expect( () =>
			parseDataTablePaste( 'Name,Status\n"Alpha,Ready' )
		).toThrow();
		expect( () =>
			parseDataTablePaste( 'A,B,C,D,E,F,G,H,I\n1,2,3,4,5,6,7,8,9' )
		).toThrow();
	} );

	it( 'filters case-insensitively and sorts numbers naturally', () => {
		const rows = [
			[ 'Plan 10', 'Ready' ],
			[ 'Plan 2', 'Draft' ],
			[ 'Plan 1', 'Ready' ],
		];
		expect( filterDataTableRows( rows, 'draft' ) ).toEqual( [ rows[ 1 ] ] );
		expect( sortDataTableRows( rows, 0 ) ).toEqual( [
			rows[ 2 ],
			rows[ 1 ],
			rows[ 0 ],
		] );
		expect( sortDataTableRows( rows, 0, 'descending' )[ 0 ] ).toEqual(
			rows[ 0 ]
		);
	} );
} );
