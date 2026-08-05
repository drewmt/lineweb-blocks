export function evidenceWarnings( attributes, now = new Date() ) {
	const warnings = [];
	const sourceLabel = String( attributes?.sourceLabel || '' ).trim();
	const sourceUrl = String( attributes?.sourceUrl || '' ).trim();
	const reviewedDate = String( attributes?.reviewedDate || '' ).trim();

	if ( ! sourceLabel ) {
		warnings.push( 'missingSourceLabel' );
	}
	if ( ! sourceUrl ) {
		warnings.push( 'missingSourceUrl' );
	} else {
		try {
			const url = new URL( sourceUrl );
			if ( ! [ 'http:', 'https:' ].includes( url.protocol ) ) {
				warnings.push( 'invalidSourceUrl' );
			}
		} catch {
			warnings.push( 'invalidSourceUrl' );
		}
	}
	if ( ! reviewedDate ) {
		warnings.push( 'missingReviewedDate' );
	} else {
		const reviewed = new Date( `${ reviewedDate }T00:00:00Z` );
		if ( Number.isNaN( reviewed.getTime() ) ) {
			warnings.push( 'invalidReviewedDate' );
		} else if (
			now.getTime() - reviewed.getTime() >
			365 * 24 * 60 * 60 * 1000
		) {
			warnings.push( 'staleReviewedDate' );
		}
	}

	return warnings;
}
