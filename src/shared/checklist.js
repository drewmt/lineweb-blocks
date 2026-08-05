export function calculateChecklistProgress( items ) {
	const normalized = Array.isArray( items ) ? items : [];
	const total = normalized.length;
	const completed = normalized.filter( ( item ) =>
		Boolean( item?.defaultChecked )
	).length;
	return {
		total,
		completed,
		percent: total > 0 ? Math.round( ( completed / total ) * 100 ) : 0,
	};
}
