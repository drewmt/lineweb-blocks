import { getElement, store } from '@wordpress/interactivity';

function format( value, currency, position ) {
	const amount = new Intl.NumberFormat(
		document.documentElement.lang || undefined,
		{ maximumFractionDigits: 2 }
	).format( value );
	return position === 'after'
		? `${ amount }\u00a0${ currency }`
		: `${ currency }${ amount }`;
}

function recalculate( root ) {
	let minimum = 0;
	let maximum = 0;
	root.querySelectorAll( '[data-lwb-cost-item]' ).forEach( ( item ) => {
		const checkbox = item.querySelector( 'input[type="checkbox"]' );
		if ( checkbox && checkbox.checked ) {
			minimum +=
				Number( item.dataset.minimum || 0 ) *
				Number( item.dataset.quantity || 1 );
			maximum +=
				Number( item.dataset.maximum || 0 ) *
				Number( item.dataset.quantity || 1 );
		}
	} );
	const currency = root.dataset.lwbCurrency || '';
	const position = root.dataset.lwbPosition || 'before';
	const output =
		minimum === maximum
			? format( minimum, currency, position )
			: `${ format( minimum, currency, position ) } – ${ format(
					maximum,
					currency,
					position
			  ) }`;
	root.querySelector( '[data-lwb-cost-total]' ).textContent = output;
}

store( 'linewebCostEstimator', {
	actions: {
		recalculate() {
			const root = getElement().ref.closest( '.lwb-cost' );
			if ( root ) {
				recalculate( root );
			}
		},
		reset() {
			const root = getElement().ref.closest( '.lwb-cost' );
			if ( ! root ) {
				return;
			}
			root.querySelectorAll(
				'[data-lwb-optional] input[type="checkbox"]'
			).forEach( ( input ) => {
				input.checked = false;
			} );
			recalculate( root );
		},
	},
} );
