import { getElement, store } from '@wordpress/interactivity';

const collator = new Intl.Collator( undefined, {
	numeric: true,
	sensitivity: 'base',
} );

function getRoot() {
	return getElement().ref.closest( '.lwb-data-table' );
}

function updateStatus( root ) {
	const rows = [ ...root.querySelectorAll( '[data-lwb-table-row]' ) ];
	const visible = rows.filter( ( row ) => ! row.hidden ).length;
	const template = root.dataset.lwbCountTemplate || '%1$d of %2$d rows shown';
	root.querySelector( '[data-lwb-table-status]' ).textContent = template
		.replace( '%1$d', String( visible ) )
		.replace( '%2$d', String( rows.length ) );
	root.querySelector( '[data-lwb-table-empty]' ).hidden = visible !== 0;
}

store( 'linewebDataTable', {
	actions: {
		search() {
			const input = getElement().ref;
			const root = getRoot();
			if ( ! root ) {
				return;
			}
			const query = input.value.trim().toLocaleLowerCase();
			root.querySelectorAll( '[data-lwb-table-row]' ).forEach(
				( row ) => {
					row.hidden = Boolean(
						query &&
							! row.dataset.lwbRowSearch
								.toLocaleLowerCase()
								.includes( query )
					);
				}
			);
			updateStatus( root );
		},
		sort() {
			const button = getElement().ref;
			const root = getRoot();
			if ( ! root ) {
				return;
			}
			const column = Number( button.dataset.lwbSortColumn );
			const heading = button.closest( 'th' );
			const direction =
				heading.getAttribute( 'aria-sort' ) === 'ascending'
					? 'descending'
					: 'ascending';
			const multiplier = direction === 'descending' ? -1 : 1;
			const body = root.querySelector( 'tbody' );
			const rows = [ ...body.querySelectorAll( '[data-lwb-table-row]' ) ];

			rows.map( ( row, index ) => ( { row, index } ) )
				.sort( ( first, second ) => {
					const firstValue =
						first.row.children[ column ]?.dataset.lwbSortValue ||
						'';
					const secondValue =
						second.row.children[ column ]?.dataset.lwbSortValue ||
						'';
					const compared = collator.compare(
						firstValue,
						secondValue
					);
					return compared === 0
						? first.index - second.index
						: compared * multiplier;
				} )
				.forEach( ( entry ) => body.append( entry.row ) );

			root.querySelectorAll( 'th[aria-sort]' ).forEach( ( cell ) => {
				cell.setAttribute( 'aria-sort', 'none' );
				cell.querySelector( '[data-lwb-sort-indicator]' ).textContent =
					'↕';
			} );
			heading.setAttribute( 'aria-sort', direction );
			heading.querySelector( '[data-lwb-sort-indicator]' ).textContent =
				direction === 'ascending' ? '↑' : '↓';
		},
	},
} );
