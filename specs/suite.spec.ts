import type { Page } from '@playwright/test';
import { expect, test } from '@wordpress/e2e-test-utils-playwright';

import { watchBrowserProblems } from './browser-problems';

async function expectNoPageOverflow( page: Page ) {
	const hasHorizontalOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth
	);
	expect( hasHorizontalOverflow ).toBe( false );
}

test( 'publishes an interactive ROI calculator without collecting data', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'ROI calculator test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/roi-calculator',
		attributes: { align: 'wide' },
	} );

	const editorCalculator = editor.canvas.locator(
		'.wp-block-lineweb-roi-calculator'
	);
	await expect( editorCalculator ).toBeVisible();
	await expect( editorCalculator.locator( '.lwb-roi__heading' ) ).toHaveText(
		'Estimate the return before you decide'
	);
	await expect(
		editorCalculator.locator( 'input[type="number"]' )
	).toHaveCount( 4 );
	await expect(
		editorCalculator.locator( '.lwb-roi__result--hero strong' )
	).toHaveText( '52.7%' );

	await editorCalculator.getByLabel( 'Monthly value created' ).fill( '6000' );
	await expect(
		editorCalculator.locator( '.lwb-roi__result--hero strong' )
	).toHaveText( '118.2%' );

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );
	const calculator = page.locator( '.wp-block-lineweb-roi-calculator' );
	const valueInput = calculator.getByLabel( 'Monthly value created' );

	await expect( calculator ).toBeVisible();
	await expect(
		calculator.locator( '.lwb-roi__result--hero strong' )
	).toHaveText( '118.2%' );
	await valueInput.fill( '2500' );
	await expect(
		calculator.locator( '.lwb-roi__result--hero strong' )
	).toHaveText( '-9.1%' );
	await expect(
		calculator.locator( '.lwb-roi__result.is-negative' )
	).toBeVisible();
	await valueInput.fill( '6000' );
	await expect(
		calculator.locator( '.lwb-roi__result--hero strong' )
	).toHaveText( '118.2%' );
	await valueInput.blur();

	await page.screenshot( {
		path: 'artifacts/suite-roi-desktop.png',
		fullPage: true,
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	const inputBox = await valueInput.boundingBox();
	expect( inputBox?.height ).toBeGreaterThanOrEqual( 44 );
	await expectNoPageOverflow( page );

	await page.screenshot( {
		path: 'artifacts/suite-roi-mobile.png',
		fullPage: true,
	} );

	expect( browserProblems ).toEqual( [] );
} );

test( 'publishes a semantic matrix and filters identical rows', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'Decision matrix test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/decision-matrix',
		attributes: { align: 'wide' },
	} );

	const editorMatrix = editor.canvas.locator(
		'.wp-block-lineweb-decision-matrix'
	);
	await expect( editorMatrix ).toBeVisible();
	await expect( editorMatrix.locator( 'tbody tr' ) ).toHaveCount( 5 );
	await editorMatrix
		.getByRole( 'button', { name: 'Show differences only' } )
		.click();
	await expect( editorMatrix.locator( 'tbody tr' ) ).toHaveCount( 4 );

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );
	const matrix = page.locator( '.wp-block-lineweb-decision-matrix' );
	const filterButton = matrix.getByRole( 'button', {
		name: 'Show differences only',
	} );
	const identicalRow = matrix.locator( 'tbody tr', {
		hasText: 'Security baseline',
	} );

	await expect( matrix ).toBeVisible();
	await expect( matrix.getByRole( 'table' ) ).toBeVisible();
	await expect( matrix.locator( 'tbody tr' ) ).toHaveCount( 5 );
	await expect( identicalRow ).toBeVisible();
	await filterButton.click();
	await expect( filterButton ).toHaveAttribute( 'aria-pressed', 'true' );
	await expect( identicalRow ).toHaveCSS( 'display', 'none' );

	await page.screenshot( {
		path: 'artifacts/suite-matrix-desktop.png',
		fullPage: true,
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	const filterBox = await filterButton.boundingBox();
	expect( filterBox?.height ).toBeGreaterThanOrEqual( 44 );
	await expect(
		matrix.getByText( 'Scroll horizontally to compare all options.' )
	).toBeVisible();
	await expectNoPageOverflow( page );

	await page.screenshot( {
		path: 'artifacts/suite-matrix-mobile.png',
		fullPage: true,
	} );

	expect( browserProblems ).toEqual( [] );
} );

test( 'publishes an honest, source-aware evidence board', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'Evidence board test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/evidence-board',
		attributes: { align: 'wide' },
	} );

	const editorBoard = editor.canvas.locator(
		'.wp-block-lineweb-evidence-board'
	);
	const editorItems = editorBoard.locator(
		'.wp-block-lineweb-evidence-item'
	);

	await expect( editorBoard ).toBeVisible();
	await expect( editorItems ).toHaveCount( 3 );
	expect(
		await editorItems
			.locator( '.lwb-evidence-card__kicker' )
			.evaluateAll( ( elements ) =>
				elements.map( ( element ) => element.tagName )
			)
	).toEqual( [ 'H3', 'H3', 'H3' ] );

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );
	const board = page.locator( '.wp-block-lineweb-evidence-board' );

	await expect( board ).toBeVisible();
	await expect( board.getByRole( 'article' ) ).toHaveCount( 3 );
	await expect( board.getByRole( 'heading', { level: 3 } ) ).toHaveCount( 3 );
	await expect( board.getByText( 'Source:', { exact: false } ) ).toHaveCount(
		3
	);
	await expect( board.getByRole( 'link' ) ).toHaveCount( 0 );

	await page.screenshot( {
		path: 'artifacts/suite-evidence-desktop.png',
		fullPage: true,
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	await expectNoPageOverflow( page );

	await page.screenshot( {
		path: 'artifacts/suite-evidence-mobile.png',
		fullPage: true,
	} );

	expect( browserProblems ).toEqual( [] );
} );

test( 'publishes practical cost and readiness tools without persistence', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'Cost and readiness tools test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/cost-estimator',
		attributes: { align: 'wide' },
	} );
	await editor.insertBlock( {
		name: 'lineweb/readiness-checklist',
		attributes: { align: 'wide' },
	} );

	const editorEstimator = editor.canvas.locator(
		'.wp-block-lineweb-cost-estimator'
	);
	const editorChecklist = editor.canvas.locator(
		'.wp-block-lineweb-readiness-checklist'
	);
	await expect( editorEstimator ).toBeVisible();
	await expect( editorEstimator.locator( '.lwb-cost-item' ) ).toHaveCount(
		3
	);
	await expect( editorChecklist ).toBeVisible();
	await expect(
		editorChecklist.locator( '.lwb-checklist-item' )
	).toHaveCount( 4 );

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );
	const estimator = page.locator( '.wp-block-lineweb-cost-estimator' );
	const checklist = page.locator( '.wp-block-lineweb-readiness-checklist' );
	const estimateTotal = estimator.locator( '[data-lwb-cost-total]' );
	const optionalCost = estimator.getByLabel( 'Content preparation' );

	await expect( estimator ).toBeVisible();
	await expect( estimator.locator( '[data-lwb-cost-item]' ) ).toHaveCount(
		3
	);
	await expect( estimateTotal ).toContainText( '800' );
	await expect( estimateTotal ).toContainText( '1,200' );
	await optionalCost.check();
	await expect( estimateTotal ).toContainText( '1,050' );
	await expect( estimateTotal ).toContainText( '1,700' );
	await estimator
		.getByRole( 'button', { name: 'Reset optional items' } )
		.click();
	await expect( optionalCost ).not.toBeChecked();
	await expect( estimateTotal ).toContainText( '800' );

	const checklistItems = checklist.locator( 'input[type="checkbox"]' );
	await expect( checklistItems ).toHaveCount( 4 );
	await expect(
		checklist.getByText( '0 of 4 items complete' )
	).toBeVisible();
	for ( const checkbox of await checklistItems.all() ) {
		await checkbox.check();
	}
	await expect(
		checklist.locator( '[data-lwb-checklist-percent]' )
	).toHaveText( '100%' );
	await expect(
		checklist.getByText( 'All checklist items are complete.' )
	).toBeVisible();
	await checklist.getByRole( 'button', { name: 'Reset checklist' } ).click();
	await expect(
		checklist.getByText( '0 of 4 items complete' )
	).toBeVisible();

	await page.setViewportSize( { width: 375, height: 812 } );
	const optionalRowBox = await estimator
		.locator( '[data-lwb-cost-item]' )
		.nth( 1 )
		.boundingBox();
	expect( optionalRowBox?.height ).toBeGreaterThanOrEqual( 44 );
	const checklistRowBox = await checklist
		.locator( '[data-lwb-checklist-item]' )
		.first()
		.boundingBox();
	expect( checklistRowBox?.height ).toBeGreaterThanOrEqual( 44 );
	await expectNoPageOverflow( page );

	expect( browserProblems ).toEqual( [] );
} );

test( 'publishes searchable tables, resource libraries, and balanced reviews', async ( {
	admin,
	editor,
	page,
} ) => {
	const browserProblems = watchBrowserProblems( page );

	await admin.createNewPost( {
		title: 'Practical content tools test',
		showWelcomeGuide: false,
	} );
	for ( const name of [
		'lineweb/data-table',
		'lineweb/resource-library',
		'lineweb/pros-cons',
	] ) {
		await expect
			.poll(
				() =>
					page.evaluate(
						( blockName ) =>
							Boolean(
								window.wp?.blocks?.getBlockType( blockName )
							),
						name
					),
				{ timeout: 10_000 }
			)
			.toBe( true );
		await editor.insertBlock( { name, attributes: { align: 'wide' } } );
	}

	const editorTable = editor.canvas.locator( '.wp-block-lineweb-data-table' );
	const editorLibrary = editor.canvas.locator(
		'.wp-block-lineweb-resource-library'
	);
	const editorSummary = editor.canvas.locator(
		'.wp-block-lineweb-pros-cons'
	);
	await expect( editorTable ).toBeVisible();
	await expect( editorTable.locator( 'tbody tr' ) ).toHaveCount( 3 );
	await expect(
		editorLibrary.locator( '.wp-block-lineweb-resource-item' )
	).toHaveCount( 3 );
	await expect( editorSummary ).toBeVisible();
	expect( page.url() ).toContain( '/wp-admin/post-new.php' );

	const postId = await editor.publishPost();
	expect( postId ).toBeGreaterThan( 0 );
	const savedContent = await page.evaluate( () =>
		window.wp.data.select( 'core/editor' ).getEditedPostContent()
	);
	expect( savedContent ).toContain( 'wp:lineweb/data-table' );
	expect( savedContent ).toContain( 'wp:lineweb/resource-library' );
	expect( savedContent ).toContain( 'wp:lineweb/pros-cons' );
	await page.goto( `/?p=${ postId }` );

	const table = page.locator( '.wp-block-lineweb-data-table' );
	const tableRows = table.locator( 'tbody tr' );
	const tableSearch = table.getByLabel( 'Search this table' );
	await expect( table.getByRole( 'table' ) ).toBeVisible();
	await expect( tableRows ).toHaveCount( 3 );
	await tableSearch.fill( 'quality' );
	await expect( tableRows.nth( 0 ) ).toBeHidden();
	await expect( tableRows.nth( 2 ) ).toBeVisible();
	await expect( table.getByText( '1 of 3 rows shown' ) ).toBeVisible();
	await tableSearch.fill( 'missing value' );
	await expect(
		table.getByText( 'No rows match your search.' )
	).toBeVisible();
	await tableSearch.fill( '' );
	const ownerSort = table.getByRole( 'button', { name: 'Sort by Owner' } );
	await ownerSort.click();
	await expect( ownerSort.locator( 'xpath=..' ) ).toHaveAttribute(
		'aria-sort',
		'ascending'
	);
	await expect( tableRows.first() ).toContainText( 'Content preparation' );

	const library = page.locator( '.wp-block-lineweb-resource-library' );
	const resources = library.locator( '[data-lwb-resource-item]' );
	const resourceSearch = library.getByLabel( 'Search resources' );
	await expect( resources ).toHaveCount( 3 );
	await resourceSearch.fill( 'policy' );
	await expect( resources.nth( 0 ) ).toBeHidden();
	await expect( resources.nth( 1 ) ).toBeVisible();
	await expect( library.getByText( '1 of 3 resources shown' ) ).toBeVisible();
	await resourceSearch.fill( '' );
	await library.getByRole( 'button', { name: 'Guides' } ).click();
	await expect( resources.nth( 0 ) ).toBeVisible();
	await expect( resources.nth( 1 ) ).toBeHidden();
	await library.getByRole( 'button', { name: 'All resources' } ).click();
	await expect( resources ).toHaveCount( 3 );

	const summary = page.locator( '.wp-block-lineweb-pros-cons' );
	await expect( summary ).toBeVisible();
	await expect( summary.locator( '.lwb-pros-cons__list li' ) ).toHaveCount(
		5
	);
	await expect( summary.getByText( 'Practical verdict' ) ).toBeVisible();
	await expect(
		summary.getByText( 'Teams that want a clear, maintainable solution' )
	).toBeVisible();

	await page.screenshot( {
		path: 'artifacts/practical-content-tools-desktop.png',
		fullPage: true,
	} );
	await page.addStyleTag( {
		content: '#wpadminbar { display: none !important; }',
	} );
	await page.locator( '.wp-block-post-content, .entry-content' ).screenshot( {
		path: 'artifacts/practical-content-tools-content.png',
	} );

	await page.setViewportSize( { width: 375, height: 812 } );
	const searchBox = await tableSearch.boundingBox();
	expect( searchBox?.height ).toBeGreaterThanOrEqual( 44 );
	const filterBox = await library
		.getByRole( 'button', { name: 'All resources' } )
		.boundingBox();
	expect( filterBox?.height ).toBeGreaterThanOrEqual( 44 );
	const prosBox = await summary
		.locator( '.lwb-pros-cons__list--pros' )
		.boundingBox();
	const consBox = await summary
		.locator( '.lwb-pros-cons__list--cons' )
		.boundingBox();
	expect( prosBox ).not.toBeNull();
	expect( consBox ).not.toBeNull();
	expect( consBox!.y ).toBeGreaterThan( prosBox!.y + 20 );
	await expectNoPageOverflow( page );

	await page.screenshot( {
		path: 'artifacts/practical-content-tools-mobile.png',
		fullPage: true,
	} );

	expect( browserProblems ).toEqual( [] );
} );

test( 'publishes a semantic process timeline and keyboard image comparison', async ( {
	admin,
	editor,
	page,
} ) => {
	test.setTimeout( 180_000 );
	const browserProblems = watchBrowserProblems( page );
	const beforeUrl =
		'/wp-content/plugins/lineweb-blocks/tools/demo-assets/starter.png';
	const afterUrl =
		'/wp-content/plugins/lineweb-blocks/tools/demo-assets/growth.png';

	await admin.createNewPost( {
		title: 'Timeline and image comparison test',
		showWelcomeGuide: false,
	} );
	await editor.insertBlock( {
		name: 'lineweb/process-timeline',
		attributes: { align: 'wide' },
	} );
	await editor.insertBlock( {
		name: 'lineweb/before-after',
		attributes: {
			align: 'wide',
			beforeUrl,
			afterUrl,
			beforeAlt: 'Starter product before the workflow update',
			afterAlt: 'Growth product after the workflow update',
			caption: 'A synthetic visual comparison for automated testing.',
		},
	} );

	await expect(
		editor.canvas.locator( '.wp-block-lineweb-process-timeline' )
	).toBeVisible();
	await expect(
		editor.canvas.locator( '.wp-block-lineweb-process-timeline li' )
	).toHaveCount( 3 );
	await expect(
		editor.canvas.locator( '.wp-block-lineweb-before-after img' )
	).toHaveCount( 2 );

	const postId = await editor.publishPost();
	await page.goto( `/?p=${ postId }` );

	const timeline = page.locator( '.wp-block-lineweb-process-timeline' );
	const comparison = page.locator( '.wp-block-lineweb-before-after' );
	const slider = comparison.getByRole( 'slider', {
		name: 'Reveal before and after comparison',
	} );

	await expect( timeline.locator( 'ol' ) ).toBeVisible();
	await expect( timeline.locator( 'li' ) ).toHaveCount( 3 );
	await expect( timeline.getByText( 'Current' ) ).toHaveCount( 1 );
	await expect( comparison.locator( 'figcaption' ) ).toHaveCount( 1 );
	await expect( comparison.locator( 'img' ) ).toHaveCount( 2 );
	await expect( slider ).toHaveValue( '50' );
	await slider.focus();
	await page.keyboard.press( 'ArrowRight' );
	await expect( slider ).toHaveValue( '51' );
	await expect( slider ).toHaveAttribute(
		'aria-valuetext',
		'51% after image revealed'
	);

	await page.addStyleTag( {
		content: '#wpadminbar { display: none !important; }',
	} );
	const featureContent = page.locator(
		'.wp-block-post-content, .entry-content'
	);
	await featureContent.screenshot( {
		path: 'artifacts/timeline-before-after-desktop.png',
	} );
	await page.setViewportSize( { width: 375, height: 812 } );
	const sliderBox = await slider.boundingBox();
	expect( sliderBox?.height ).toBeGreaterThanOrEqual( 44 );
	await expectNoPageOverflow( page );
	await featureContent.screenshot( {
		path: 'artifacts/timeline-before-after-mobile.png',
	} );

	expect( browserProblems ).toEqual( [] );
} );
