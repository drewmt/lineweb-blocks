const MINIMUM_OPTIONS = 2;
const MAXIMUM_OPTIONS = 5;

export function normalizeOptionLabels( labels, legacyLabels = [] ) {
	const source =
		Array.isArray( labels ) && labels.length ? labels : legacyLabels;
	const normalized = source
		.slice( 0, MAXIMUM_OPTIONS )
		.map( ( label, index ) =>
			String( label || `Option ${ index + 1 }` ).slice( 0, 80 )
		);

	while ( normalized.length < MINIMUM_OPTIONS ) {
		normalized.push( `Option ${ normalized.length + 1 }` );
	}

	return normalized;
}

export function normalizeMatrixRows( rows, optionCount = 3, maximum = 20 ) {
	if ( ! Array.isArray( rows ) ) {
		return [];
	}

	const safeOptionCount = Math.min(
		MAXIMUM_OPTIONS,
		Math.max( MINIMUM_OPTIONS, Number( optionCount ) || 3 )
	);

	return rows.slice( 0, maximum ).map( ( row, index ) => ( {
		id: String( row?.id || `row-${ index + 1 }` ).slice( 0, 64 ),
		feature: String( row?.feature || '' ).slice( 0, 120 ),
		values: Array.from( { length: safeOptionCount }, ( _, valueIndex ) =>
			String( row?.values?.[ valueIndex ] || '' ).slice( 0, 120 )
		),
	} ) );
}

export function matrixRowIsDifferent( row, optionCount ) {
	const count = Math.min(
		MAXIMUM_OPTIONS,
		Math.max(
			MINIMUM_OPTIONS,
			Number( optionCount ) || row?.values?.length || 3
		)
	);
	const normalized = Array.from( { length: count }, ( _, index ) =>
		String( row?.values?.[ index ] || '' )
			.trim()
			.toLocaleLowerCase()
	);

	return new Set( normalized ).size > 1;
}

export function moveMatrixRow( rows, fromIndex, toIndex ) {
	if (
		fromIndex < 0 ||
		toIndex < 0 ||
		fromIndex >= rows.length ||
		toIndex >= rows.length
	) {
		return rows;
	}

	const nextRows = [ ...rows ];
	const [ movedRow ] = nextRows.splice( fromIndex, 1 );
	nextRows.splice( toIndex, 0, movedRow );
	return nextRows;
}

function parseLine( line, delimiter ) {
	const cells = [];
	let cell = '';
	let quoted = false;

	for ( let index = 0; index < line.length; index++ ) {
		const character = line[ index ];
		if ( character === '"' ) {
			if ( quoted && line[ index + 1 ] === '"' ) {
				cell += '"';
				index++;
			} else {
				quoted = ! quoted;
			}
		} else if ( character === delimiter && ! quoted ) {
			cells.push( cell.trim() );
			cell = '';
		} else {
			cell += character;
		}
	}

	if ( quoted ) {
		throw new Error( 'Unclosed quoted value.' );
	}
	cells.push( cell.trim() );
	return cells;
}

export function parseMatrixPaste( value ) {
	const text = String( value || '' ).trim();
	if ( ! text ) {
		throw new Error( 'Paste a header and at least one comparison row.' );
	}

	const lines = text.split( /\r?\n/ ).filter( ( line ) => line.trim() );
	if ( lines.length < 2 || lines.length > 21 ) {
		throw new Error( 'Use one header and between one and twenty rows.' );
	}

	const delimiter = lines[ 0 ].includes( '\t' ) ? '\t' : ',';
	const parsed = lines.map( ( line ) => parseLine( line, delimiter ) );
	const width = parsed[ 0 ].length;
	if ( width < 3 || width > 6 ) {
		throw new Error(
			'The table must contain a feature column and two to five options.'
		);
	}
	if ( parsed.some( ( row ) => row.length !== width ) ) {
		throw new Error(
			'Every pasted row must have the same number of columns.'
		);
	}

	return {
		labels: normalizeOptionLabels( parsed[ 0 ].slice( 1 ) ),
		rows: parsed.slice( 1 ).map( ( row, index ) => ( {
			id: `imported-${ index + 1 }`,
			feature: row[ 0 ].slice( 0, 120 ),
			values: row.slice( 1 ).map( ( cell ) => cell.slice( 0, 120 ) ),
		} ) ),
	};
}
