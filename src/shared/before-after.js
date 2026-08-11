export function clampComparisonPosition( value, fallback = 50 ) {
	const number = Number( value );
	if ( ! Number.isFinite( number ) ) {
		return fallback;
	}
	return Math.min( 90, Math.max( 10, Math.round( number ) ) );
}

export function comparisonRatio( value ) {
	return [ '16-9', '4-3', 'square' ].includes( value ) ? value : '16-9';
}
