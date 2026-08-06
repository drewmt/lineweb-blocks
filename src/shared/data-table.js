const MINIMUM_COLUMNS = 2;
const MAXIMUM_COLUMNS = 8;
const MAXIMUM_ROWS = 100;
const MAXIMUM_CELL_LENGTH = 240;

function pasteError( code ) {
	const error = new Error( code );
	error.code = code;
	return error;
}

function cleanCell( value ) {
	return String( value ?? '' )
		.replace( /\s+/g, ' ' )
		.trim()
		.slice( 0, MAXIMUM_CELL_LENGTH );
}

export function normalizeDataTable( columns, rows ) {
	const normalizedColumns = Array.isArray( columns )
		? columns
				.slice( 0, MAXIMUM_COLUMNS )
				.map(
					( column, index ) =>
						cleanCell( column ) || `Column ${ index + 1 }`
				)
		: [];

	while ( normalizedColumns.length < MINIMUM_COLUMNS ) {
		normalizedColumns.push( `Column ${ normalizedColumns.length + 1 }` );
	}

	const normalizedRows = Array.isArray( rows )
		? rows
				.slice( 0, MAXIMUM_ROWS )
				.map( ( row ) =>
					Array.from(
						{ length: normalizedColumns.length },
						( _, index ) =>
							cleanCell(
								Array.isArray( row ) ? row[ index ] : ''
							)
					)
				)
		: [];

	return { columns: normalizedColumns, rows: normalizedRows };
}

function delimiterCounts( value ) {
	const counts = { ',': 0, ';': 0, '\t': 0 };
	let quoted = false;

	for ( let index = 0; index < value.length; index++ ) {
		const character = value[ index ];
		if ( character === '"' ) {
			if ( quoted && value[ index + 1 ] === '"' ) {
				index++;
			} else {
				quoted = ! quoted;
			}
		} else if ( ( character === '\n' || character === '\r' ) && ! quoted ) {
			break;
		} else if ( ! quoted && Object.hasOwn( counts, character ) ) {
			counts[ character ]++;
		}
	}

	return counts;
}

function detectDelimiter( value ) {
	const counts = delimiterCounts( value );
	return Object.entries( counts ).sort( ( first, second ) => {
		if ( second[ 1 ] === first[ 1 ] ) {
			return first[ 0 ] === '\t' ? -1 : 1;
		}
		return second[ 1 ] - first[ 1 ];
	} )[ 0 ][ 0 ];
}

function parseDelimitedRows( value, delimiter ) {
	const rows = [];
	let row = [];
	let cell = '';
	let quoted = false;

	for ( let index = 0; index < value.length; index++ ) {
		const character = value[ index ];
		if ( character === '"' ) {
			if ( quoted && value[ index + 1 ] === '"' ) {
				cell += '"';
				index++;
			} else {
				quoted = ! quoted;
			}
		} else if ( character === delimiter && ! quoted ) {
			row.push( cleanCell( cell ) );
			cell = '';
		} else if ( ( character === '\n' || character === '\r' ) && ! quoted ) {
			if ( character === '\r' && value[ index + 1 ] === '\n' ) {
				index++;
			}
			row.push( cleanCell( cell ) );
			if ( row.some( Boolean ) ) {
				rows.push( row );
			}
			row = [];
			cell = '';
		} else {
			cell += character;
		}
	}

	if ( quoted ) {
		throw pasteError( 'unclosed_quote' );
	}

	row.push( cleanCell( cell ) );
	if ( row.some( Boolean ) ) {
		rows.push( row );
	}

	return rows;
}

export function parseDataTablePaste( value ) {
	const text = String( value ?? '' ).trim();
	if ( ! text ) {
		throw pasteError( 'empty_table' );
	}
	if ( text.length > 50_000 ) {
		throw pasteError( 'table_too_large' );
	}

	const parsed = parseDelimitedRows( text, detectDelimiter( text ) );
	if ( parsed.length < 2 || parsed.length > MAXIMUM_ROWS + 1 ) {
		throw pasteError( 'invalid_row_count' );
	}

	const width = parsed[ 0 ].length;
	if ( width < MINIMUM_COLUMNS || width > MAXIMUM_COLUMNS ) {
		throw pasteError( 'invalid_column_count' );
	}
	if ( parsed.some( ( row ) => row.length !== width ) ) {
		throw pasteError( 'uneven_rows' );
	}

	return normalizeDataTable( parsed[ 0 ], parsed.slice( 1 ) );
}

export function filterDataTableRows( rows, query ) {
	const normalizedQuery = cleanCell( query ).toLocaleLowerCase();
	if ( ! normalizedQuery ) {
		return rows;
	}

	return rows.filter( ( row ) =>
		row.some( ( cell ) =>
			cleanCell( cell ).toLocaleLowerCase().includes( normalizedQuery )
		)
	);
}

export function sortDataTableRows(
	rows,
	columnIndex,
	direction = 'ascending'
) {
	const multiplier = direction === 'descending' ? -1 : 1;
	const collator = new Intl.Collator( undefined, {
		numeric: true,
		sensitivity: 'base',
	} );

	return rows
		.map( ( row, index ) => ( { row, index } ) )
		.sort( ( first, second ) => {
			const compared = collator.compare(
				cleanCell( first.row[ columnIndex ] ),
				cleanCell( second.row[ columnIndex ] )
			);
			return compared === 0
				? first.index - second.index
				: compared * multiplier;
		} )
		.map( ( entry ) => entry.row );
}
