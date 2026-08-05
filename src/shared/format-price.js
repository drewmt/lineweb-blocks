/**
 * Format a price for the block-editor preview.
 *
 * The public view uses WordPress' locale-aware PHP formatter. This companion
 * keeps the editing experience predictable without shipping a frontend React
 * bundle.
 *
 * @param {string|number}    rawPrice Raw price value.
 * @param {string}           currency Currency symbol or short code.
 * @param {'before'|'after'} position Currency position.
 * @return {string} Formatted display value.
 */
export function formatPrice( rawPrice, currency, position = 'before' ) {
	const price = String( rawPrice ?? '' )
		.trim()
		.slice( 0, 32 );
	if ( ! price ) {
		return 'Custom';
	}

	const normalized = price.replace( ',', '.' );

	if ( ! /^\d{1,9}(?:\.\d{1,2})?$/.test( normalized ) ) {
		return price;
	}

	const safeCurrency = String( currency ?? '' )
		.trim()
		.slice( 0, 8 );

	if ( ! safeCurrency ) {
		return price;
	}

	return position === 'after'
		? `${ price }\u00a0${ safeCurrency }`
		: `${ safeCurrency }${ price }`;
}

export function calculateAnnualSavings( monthlyPrice, annualPrice ) {
	const monthly = Number( String( monthlyPrice ?? '' ).replace( ',', '.' ) );
	const annual = Number( String( annualPrice ?? '' ).replace( ',', '.' ) );

	if (
		! Number.isFinite( monthly ) ||
		! Number.isFinite( annual ) ||
		monthly < 0 ||
		annual < 0
	) {
		return null;
	}

	const savings = monthly * 12 - annual;
	return savings > 0 ? Math.round( savings * 100 ) / 100 : null;
}
