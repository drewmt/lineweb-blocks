const STATUSES = [ 'complete', 'current', 'upcoming' ];

export function normalizeTimelineItems( value ) {
	const items = Array.isArray( value ) ? value.slice( 0, 12 ) : [];

	return items.map( ( item, index ) => ( {
		meta: String( item?.meta || `Step ${ index + 1 }` ).slice( 0, 80 ),
		title: String( item?.title || 'New milestone' ).slice( 0, 140 ),
		description: String( item?.description || '' ).slice( 0, 360 ),
		status: STATUSES.includes( item?.status ) ? item.status : 'upcoming',
		linkLabel: String( item?.linkLabel || '' ).slice( 0, 80 ),
		linkUrl: String( item?.linkUrl || '' ).slice( 0, 500 ),
	} ) );
}

export function moveTimelineItem( items, fromIndex, toIndex ) {
	if (
		! Array.isArray( items ) ||
		fromIndex < 0 ||
		toIndex < 0 ||
		fromIndex >= items.length ||
		toIndex >= items.length ||
		fromIndex === toIndex
	) {
		return Array.isArray( items ) ? [ ...items ] : [];
	}

	const next = [ ...items ];
	const [ moved ] = next.splice( fromIndex, 1 );
	next.splice( toIndex, 0, moved );
	return next;
}

export function createTimelineItem( index = 0, labels = {} ) {
	return {
		meta: `${ labels.step || 'Step' } ${ index + 1 }`,
		title: labels.title || 'New milestone',
		description:
			labels.description ||
			'Explain what happens at this point and what the reader should expect.',
		status: 'upcoming',
		linkLabel: '',
		linkUrl: '',
	};
}
