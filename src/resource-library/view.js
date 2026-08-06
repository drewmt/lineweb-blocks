import { getElement, store } from '@wordpress/interactivity';

function getRoot() {
	return getElement().ref.closest( '.lwb-resource-library' );
}

function update( root ) {
	const input = root.querySelector( 'input[type="search"]' );
	const query = input?.value.trim().toLocaleLowerCase() || '';
	const category = root.dataset.lwbActiveCategory || '';
	const resources = [
		...root.querySelectorAll( '[data-lwb-resource-item]' ),
	];
	let visible = 0;

	resources.forEach( ( resource ) => {
		const matchesCategory =
			! category || resource.dataset.lwbResourceCategory === category;
		const matchesQuery =
			! query ||
			resource.dataset.lwbResourceSearch
				.toLocaleLowerCase()
				.includes( query );
		resource.hidden = ! ( matchesCategory && matchesQuery );
		if ( ! resource.hidden ) {
			visible++;
		}
	} );

	const template =
		root.dataset.lwbCountTemplate || '%1$d of %2$d resources shown';
	root.querySelector( '[data-lwb-resource-status]' ).textContent = template
		.replace( '%1$d', String( visible ) )
		.replace( '%2$d', String( resources.length ) );
	root.querySelector( '[data-lwb-resource-empty]' ).hidden = visible !== 0;
}

store( 'linewebResourceLibrary', {
	actions: {
		search() {
			const root = getRoot();
			if ( root ) {
				update( root );
			}
		},
		filter() {
			const button = getElement().ref;
			const root = getRoot();
			if ( ! root ) {
				return;
			}
			root.dataset.lwbActiveCategory =
				button.dataset.lwbResourceCategory || '';
			root.querySelectorAll( '[data-lwb-resource-category]' ).forEach(
				( filterButton ) => {
					const active = filterButton === button;
					filterButton.classList.toggle( 'is-active', active );
					filterButton.setAttribute(
						'aria-pressed',
						String( active )
					);
				}
			);
			update( root );
		},
	},
} );
