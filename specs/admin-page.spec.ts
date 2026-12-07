import { expect, test } from '@wordpress/e2e-test-utils-playwright';

import { watchBrowserProblems } from './browser-problems';

test( 'provides a useful responsive Blocks Suite administration home', async ( {
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await page.goto( '/wp-admin/admin.php?page=lineweb-blocks' );

	await expect(
		page.getByRole( 'heading', { name: 'Blocks that help people decide.' } )
	).toBeVisible();
	const featureCards = page.locator( '.lineweb-suite-admin__feature-card' );
	await expect( featureCards ).toHaveCount( 11 );
	await expect(
		featureCards.getByRole( 'heading', {
			name: 'Process Timeline',
			level: 3,
		} )
	).toBeVisible();
	await expect(
		featureCards.getByRole( 'heading', {
			name: 'Before & After Image',
			level: 3,
		} )
	).toBeVisible();
	const brandLogo = page.getByRole( 'img', {
		name: 'Lineweb — Creative Digital Agency',
	} );
	await expect( brandLogo ).toBeVisible();
	await expect( brandLogo ).toHaveAttribute( 'src', /lineweb-logo\.png/ );
	const heroCenterDelta = await page
		.locator( '.lineweb-suite-admin__brand-card' )
		.evaluate( ( card ) => {
			const logo = card.querySelector(
				'.lineweb-suite-admin__brand-mark'
			);
			if ( ! logo ) {
				return Number.POSITIVE_INFINITY;
			}
			const cardBox = card.getBoundingClientRect();
			const logoBox = logo.getBoundingClientRect();
			return Math.abs(
				cardBox.left +
					cardBox.width / 2 -
					( logoBox.left + logoBox.width / 2 )
			);
		} );
	expect( heroCenterDelta ).toBeLessThanOrEqual( 1 );
	const footerCenterDelta = await page
		.locator( '.lineweb-suite-admin__support' )
		.evaluate( ( support ) => {
			const logo = support.querySelector( 'img' );
			if ( ! logo ) {
				return Number.POSITIVE_INFINITY;
			}
			const supportBox = support.getBoundingClientRect();
			const logoBox = logo.getBoundingClientRect();
			return Math.abs(
				supportBox.left +
					supportBox.width / 2 -
					( logoBox.left + logoBox.width / 2 )
			);
		} );
	expect( footerCenterDelta ).toBeLessThanOrEqual( 1 );
	await expect(
		page.getByRole( 'link', { name: 'Create a page' } )
	).toHaveAttribute( 'href', /post-new\.php\?post_type=page/ );
	await expect(
		page.getByRole( 'link', { name: 'lineweb.gr', exact: true } )
	).toHaveAttribute( 'href', 'https://lineweb.gr/' );

	await page.screenshot( {
		path: 'artifacts/blocks-admin-home.png',
		fullPage: true,
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	const hasHorizontalOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth
	);
	expect( hasHorizontalOverflow ).toBe( false );

	await page.goto( '/wp-admin/plugins.php' );
	const pluginHeader = page.getByRole( 'rowheader', {
		name: 'Lineweb Blocks Suite',
		exact: true,
	} );
	await expect(
		pluginHeader.getByRole( 'link', { name: 'Explore suite', exact: true } )
	).toHaveAttribute( 'href', /page=lineweb-blocks/ );

	expect( browserProblems ).toEqual( [] );
} );
