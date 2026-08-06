export function normalizeResourceCategory( value ) {
	return String( value ?? '' )
		.replace( /\s+/g, ' ' )
		.trim()
		.slice( 0, 60 );
}

export function collectResourceCategories( resources ) {
	return [
		...new Set(
			resources
				.map( ( resource ) =>
					normalizeResourceCategory( resource?.category )
				)
				.filter( Boolean )
		),
	].sort( ( first, second ) => first.localeCompare( second ) );
}

export function resourceMatches( resource, query, category = '' ) {
	const normalizedCategory = normalizeResourceCategory( category );
	if (
		normalizedCategory &&
		normalizeResourceCategory( resource?.category ) !== normalizedCategory
	) {
		return false;
	}

	const normalizedQuery = String( query ?? '' )
		.trim()
		.toLocaleLowerCase();
	if ( ! normalizedQuery ) {
		return true;
	}

	return [
		resource?.title,
		resource?.description,
		resource?.category,
		resource?.format,
	]
		.map( ( value ) => String( value ?? '' ).toLocaleLowerCase() )
		.some( ( value ) => value.includes( normalizedQuery ) );
}
