import { expect, test } from '@wordpress/e2e-test-utils-playwright';

test( 'creates an accessible pricing table and switches billing periods', async ( {
	admin,
	editor,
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

	await admin.createNewPost( {
		title: 'Pricing table test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/pricing-table',
		attributes: { align: 'wide' },
	} );

	await expect( editor.canvas.locator( '.lwp-pricing__heading' ) ).toHaveText(
		'Pricing that grows with you'
	);
	await expect(
		editor.canvas.locator( '.wp-block-lineweb-pricing-plan' )
	).toHaveCount( 3 );
	const editorPlanNames = editor.canvas.locator( '.lwp-plan__name' );
	await expect( editorPlanNames ).toHaveCount( 3 );
	expect(
		await editorPlanNames.evaluateAll( ( elements ) =>
			elements.map( ( element ) => element.tagName )
		)
	).toEqual( [ 'H3', 'H3', 'H3' ] );
	await expect(
		editor.canvas.locator( '.lwp-plan__price > span' ).first()
	).toHaveText( '€29' );

	await editor.canvas.getByRole( 'button', { name: /Annual/ } ).click();
	await expect(
		editor.canvas.locator( '.lwp-plan__price > span' ).first()
	).toHaveText( '€290' );

	const postId = await editor.publishPost();
	expect( postId ).not.toBeNull();

	await page.goto( `/?p=${ postId }` );
	const pricingTable = page.locator( '.wp-block-lineweb-pricing-table' );
	const annualButton = pricingTable.getByRole( 'button', { name: /Annual/ } );
	const monthlyButton = pricingTable.getByRole( 'button', {
		name: /Monthly/,
	} );
	const firstPrice = pricingTable
		.locator( '.lwp-plan__price > span' )
		.first();

	await expect( pricingTable ).toBeVisible();
	await expect( pricingTable.getByRole( 'article' ) ).toHaveCount( 3 );
	await expect(
		pricingTable.getByRole( 'heading', { level: 3 } )
	).toHaveCount( 3 );
	await expect( annualButton ).toHaveAttribute( 'aria-pressed', 'true' );
	await expect( firstPrice ).toHaveText( '€290' );

	await monthlyButton.click();
	await expect( monthlyButton ).toHaveAttribute( 'aria-pressed', 'true' );
	await expect( annualButton ).toHaveAttribute( 'aria-pressed', 'false' );
	await expect( firstPrice ).toHaveText( '€29' );

	await page.screenshot( {
		path: 'artifacts/pricing-desktop.png',
		fullPage: true,
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	await expect( pricingTable ).toBeVisible();
	const monthlyBox = await monthlyButton.boundingBox();
	expect( monthlyBox?.height ).toBeGreaterThanOrEqual( 44 );
	const hasHorizontalOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth
	);
	expect( hasHorizontalOverflow ).toBe( false );

	await page.screenshot( {
		path: 'artifacts/pricing-mobile.png',
		fullPage: true,
	} );

	expect( browserProblems ).toEqual( [] );
} );
