import { expect, test } from '@playwright/test';

test( 'loads real RTL block styles without page overflow', async ( {
	page,
} ) => {
	const browserProblems: string[] = [];
	page.on( 'console', ( message ) => {
		const isWordPressCoreInteractivityDeprecation = message
			.text()
			.includes( 'data-wp-init--mark-as-hydrated' );
		if (
			[ 'error', 'warning' ].includes( message.type() ) &&
			! isWordPressCoreInteractivityDeprecation
		) {
			browserProblems.push( `${ message.type() }: ${ message.text() }` );
		}
	} );
	page.on( 'pageerror', ( error ) => {
		browserProblems.push( `pageerror: ${ error.message }` );
	} );

	await page.goto( '/' );
	const logoutLink = page.locator( '#wp-admin-bar-logout a' );
	if ( await logoutLink.count() ) {
		const logoutUrl = await logoutLink.getAttribute( 'href' );
		if ( logoutUrl ) {
			await page.goto( logoutUrl );
		}
	}
	await page.goto( '/lineweb-rtl-test/' );

	await expect( page.locator( 'html' ) ).toHaveAttribute( 'dir', 'rtl' );
	await expect(
		page.locator( '.wp-block-lineweb-roi-calculator' )
	).toBeVisible();
	await expect(
		page.locator( '.wp-block-lineweb-decision-matrix' )
	).toBeVisible();
	await expect(
		page.locator( '.wp-block-lineweb-data-table' )
	).toBeVisible();
	await expect(
		page.locator( '.wp-block-lineweb-resource-library' )
	).toBeVisible();
	await expect( page.locator( '.wp-block-lineweb-pros-cons' ) ).toBeVisible();
	await expect(
		page.locator( '#lineweb-decision-matrix-style-inline-css' )
	).toBeAttached();
	await expect(
		page.locator( '#lineweb-data-table-style-inline-css' )
	).toBeAttached();

	const blockDirection = await page
		.locator( '.wp-block-lineweb-roi-calculator' )
		.evaluate( ( element ) => getComputedStyle( element ).direction );
	expect( blockDirection ).toBe( 'rtl' );
	const stickyHeadingStyles = await page
		.locator( '.lwb-matrix__scroll tbody th' )
		.first()
		.evaluate( ( element ) => {
			const style = getComputedStyle( element );
			return {
				left: style.left,
				right: style.right,
				textAlign: style.textAlign,
			};
		} );
	expect( stickyHeadingStyles ).toEqual( {
		left: 'auto',
		right: '0px',
		textAlign: 'right',
	} );

	const hasHorizontalOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth
	);
	expect( hasHorizontalOverflow ).toBe( false );
	expect( browserProblems ).toEqual( [] );

	await page.screenshot( {
		path: 'artifacts/blocks-rtl-mobile.png',
		fullPage: true,
	} );
} );
