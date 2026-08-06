const MAXIMUM_ITEMS = 10;

export function normalizeProsConsItems( items, fallback = '' ) {
	const normalized = Array.isArray( items )
		? items
				.slice( 0, MAXIMUM_ITEMS )
				.map( ( item ) =>
					String( item ?? '' )
						.trim()
						.slice( 0, 180 )
				)
				.filter( Boolean )
		: [];

	return normalized.length || ! fallback
		? normalized
		: [ String( fallback ).slice( 0, 180 ) ];
}

export function moveProsConsItem( items, fromIndex, toIndex ) {
	if (
		fromIndex < 0 ||
		toIndex < 0 ||
		fromIndex >= items.length ||
		toIndex >= items.length
	) {
		return items;
	}

	const nextItems = [ ...items ];
	const [ moved ] = nextItems.splice( fromIndex, 1 );
	nextItems.splice( toIndex, 0, moved );
	return nextItems;
}
