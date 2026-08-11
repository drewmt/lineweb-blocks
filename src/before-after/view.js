import { clampComparisonPosition } from '../shared/before-after';

function updateComparison( root, input ) {
	const position = clampComparisonPosition( input.value );
	root.style.setProperty( '--lwb-before-after-position', `${ position }%` );
	const template =
		root.dataset.lwbValueTemplate || '{value}% after image revealed';
	input.setAttribute(
		'aria-valuetext',
		template.replace( '{value}', position )
	);
}

function initializeComparison( root ) {
	if ( root.dataset.lwbInitialized === 'true' ) {
		return;
	}
	const input = root.querySelector( '.lwb-before-after__range' );
	if ( ! input ) {
		return;
	}
	root.dataset.lwbInitialized = 'true';
	updateComparison( root, input );
	input.addEventListener( 'input', () => updateComparison( root, input ) );
}

function initializeAll( scope = document ) {
	scope
		.querySelectorAll( '[data-lwb-before-after]' )
		.forEach( initializeComparison );
}

initializeAll();

new window.MutationObserver( ( mutations ) => {
	mutations.forEach( ( mutation ) => {
		mutation.addedNodes.forEach( ( node ) => {
			if ( node.nodeType === window.Node.ELEMENT_NODE ) {
				if ( node.matches?.( '[data-lwb-before-after]' ) ) {
					initializeComparison( node );
				}
				initializeAll( node );
			}
		} );
	} );
} ).observe( document.documentElement, { childList: true, subtree: true } );
