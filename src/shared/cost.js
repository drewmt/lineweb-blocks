export function normalizeCostItem( attributes = {} ) {
	const quantity = Math.min(
		1000,
		Math.max( 1, Number( attributes.quantity ) || 1 )
	);
	const minimum = Math.min(
		100000000,
		Math.max( 0, Number( attributes.minCost ) || 0 )
	);
	const maximum = Math.min(
		100000000,
		Math.max( minimum, Number( attributes.maxCost ) || minimum )
	);
	return {
		quantity,
		minimum,
		maximum,
		included: ! attributes.optional || Boolean( attributes.enabled ),
	};
}

export function calculateCostTotals( items ) {
	return ( Array.isArray( items ) ? items : [] ).reduce(
		( totals, rawItem ) => {
			const item = normalizeCostItem( rawItem );
			if ( item.included ) {
				totals.minimum += item.minimum * item.quantity;
				totals.maximum += item.maximum * item.quantity;
			}
			return totals;
		},
		{ minimum: 0, maximum: 0 }
	);
}
