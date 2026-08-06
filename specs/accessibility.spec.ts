import type { Locator } from '@playwright/test';
import { expect, test } from '@wordpress/e2e-test-utils-playwright';

import { watchBrowserProblems } from './browser-problems';

async function expectVisibleFocus( control: Locator ) {
	await expect( control ).toBeFocused();
	const hasIndicator = await control.evaluate( ( element ) => {
		const style = getComputedStyle( element );
		const outlineWidth = Number.parseFloat( style.outlineWidth ) || 0;
		return (
			( style.outlineStyle !== 'none' && outlineWidth >= 2 ) ||
			( style.boxShadow !== 'none' && style.boxShadow !== '' )
		);
	} );
	expect( hasIndicator ).toBe( true );
}

test( 'supports keyboard controls, visible focus, and 200%-equivalent reflow', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'Accessibility hardening test',
		showWelcomeGuide: false,
	} );
	for ( const name of [
		'lineweb/pricing-table',
		'lineweb/decision-matrix',
		'lineweb/cost-estimator',
		'lineweb/readiness-checklist',
		'lineweb/data-table',
		'lineweb/resource-library',
	] ) {
		await editor.insertBlock( { name, attributes: { align: 'wide' } } );
	}

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );

	const pricing = page.locator( '.wp-block-lineweb-pricing-table' );
	const monthly = pricing.getByRole( 'button', { name: /Monthly/ } );
	const annual = pricing.getByRole( 'button', { name: /Annual/ } );
	await monthly.focus();
	await expectVisibleFocus( monthly );
	await page.keyboard.press( 'Space' );
	await expect( monthly ).toHaveAttribute( 'aria-pressed', 'true' );
	await page.keyboard.press( 'Tab' );
	await expectVisibleFocus( annual );
	await page.keyboard.press( 'Enter' );
	await expect( annual ).toHaveAttribute( 'aria-pressed', 'true' );

	const matrix = page.locator( '.wp-block-lineweb-decision-matrix' );
	const differences = matrix.getByRole( 'button', {
		name: 'Show differences only',
	} );
	await differences.focus();
	await expectVisibleFocus( differences );
	await page.keyboard.press( 'Enter' );
	await expect( differences ).toHaveAttribute( 'aria-pressed', 'true' );

	const estimator = page.locator( '.wp-block-lineweb-cost-estimator' );
	const optionalCost = estimator.getByLabel( 'Content preparation' );
	await optionalCost.focus();
	await expectVisibleFocus( optionalCost );
	await page.keyboard.press( 'Space' );
	await expect( optionalCost ).toBeChecked();

	const checklist = page.locator( '.wp-block-lineweb-readiness-checklist' );
	const firstChecklistItem = checklist
		.locator( 'input[type="checkbox"]' )
		.first();
	await firstChecklistItem.focus();
	await expectVisibleFocus( firstChecklistItem );
	await page.keyboard.press( 'Space' );
	await expect( firstChecklistItem ).toBeChecked();

	const dataTable = page.locator( '.wp-block-lineweb-data-table' );
	const tableSearch = dataTable.getByLabel( 'Search this table' );
	await tableSearch.focus();
	await expectVisibleFocus( tableSearch );
	const tableSort = dataTable.getByRole( 'button', {
		name: 'Sort by Status',
	} );
	await tableSort.focus();
	await expectVisibleFocus( tableSort );
	await page.keyboard.press( 'Enter' );
	await expect( tableSort.locator( 'xpath=..' ) ).toHaveAttribute(
		'aria-sort',
		'ascending'
	);

	const resourceLibrary = page.locator(
		'.wp-block-lineweb-resource-library'
	);
	const resourceSearch = resourceLibrary.getByLabel( 'Search resources' );
	await resourceSearch.focus();
	await expectVisibleFocus( resourceSearch );
	const policies = resourceLibrary.getByRole( 'button', {
		name: 'Policies',
	} );
	await policies.focus();
	await expectVisibleFocus( policies );
	await page.keyboard.press( 'Enter' );
	await expect( policies ).toHaveAttribute( 'aria-pressed', 'true' );

	// A 640 CSS-pixel viewport models a 1280px desktop viewport at 200% zoom.
	await page.setViewportSize( { width: 640, height: 800 } );
	const hasHorizontalOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth
	);
	expect( hasHorizontalOverflow ).toBe( false );
	expect( browserProblems ).toEqual( [] );
} );
