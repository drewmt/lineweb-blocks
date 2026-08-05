import { getElement, store } from '@wordpress/interactivity';

function update( root ) {
	const inputs = [
		...root.querySelectorAll(
			'[data-lwb-checklist-item] input[type="checkbox"]'
		),
	];
	const completed = inputs.filter( ( input ) => input.checked ).length;
	const total = inputs.length;
	const percent = total ? Math.round( ( completed / total ) * 100 ) : 0;
	root.querySelector(
		'[data-lwb-checklist-percent]'
	).textContent = `${ percent }%`;
	const progress = root.querySelector( '[data-lwb-checklist-progress]' );
	progress.max = Math.max( total, 1 );
	progress.value = completed;
	const countTemplate =
		root.dataset.lwbCountTemplate || '%1$d of %2$d items complete';
	root.querySelector( '[data-lwb-checklist-count]' ).textContent =
		countTemplate
			.replace( '%1$d', String( completed ) )
			.replace( '%2$d', String( total ) );
	root.querySelector( '[data-lwb-checklist-complete]' ).hidden =
		percent !== 100;
}

store( 'linewebReadinessChecklist', {
	actions: {
		update() {
			const root = getElement().ref.closest( '.lwb-checklist' );
			if ( root ) {
				update( root );
			}
		},
		reset() {
			const root = getElement().ref.closest( '.lwb-checklist' );
			if ( ! root ) {
				return;
			}
			root.querySelectorAll( '[data-lwb-checklist-item] input' ).forEach(
				( input ) => {
					input.checked = false;
				}
			);
			update( root );
		},
	},
} );
