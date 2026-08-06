import {
	ColorPalette,
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	Notice,
	PanelBody,
	SelectControl,
	TextareaControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { useState } from '@wordpress/element';
import { __, sprintf } from '@wordpress/i18n';

import {
	filterDataTableRows,
	normalizeDataTable,
	parseDataTablePaste,
	sortDataTableRows,
} from '../shared/data-table';

const ACCENTS = [ '#b5472c', '#26547c', '#23613f', '#704264' ];
const MAXIMUM_COLUMNS = 8;
const MAXIMUM_ROWS = 100;

const PASTE_ERRORS = {
	unclosed_quote: __( 'A quoted value is not closed.', 'lineweb-blocks' ),
	empty_table: __(
		'Paste a header row and at least one data row.',
		'lineweb-blocks'
	),
	table_too_large: __( 'The pasted table is too large.', 'lineweb-blocks' ),
	invalid_row_count: __(
		'Use one header and between one and one hundred rows.',
		'lineweb-blocks'
	),
	invalid_column_count: __(
		'Use between two and eight columns.',
		'lineweb-blocks'
	),
	uneven_rows: __(
		'Every row must contain the same number of columns.',
		'lineweb-blocks'
	),
};

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		caption,
		showCaption,
		showSearch,
		searchLabel,
		enableSorting,
		stickyHeader,
		mobileMode,
		noResultsLabel,
		accentColor,
	} = attributes;
	const table = normalizeDataTable( attributes.columns, attributes.rows );
	const { columns, rows } = table;
	const [ pasteValue, setPasteValue ] = useState( '' );
	const [ pasteError, setPasteError ] = useState( '' );
	const [ query, setQuery ] = useState( '' );
	const [ sortColumn, setSortColumn ] = useState( -1 );
	const [ sortDirection, setSortDirection ] = useState( 'ascending' );
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCENTS.includes( accentColor )
		? accentColor
		: ACCENTS[ 1 ];
	const filteredRows = filterDataTableRows( rows, query );
	const visibleRows =
		enableSorting && sortColumn >= 0
			? sortDataTableRows( filteredRows, sortColumn, sortDirection )
			: filteredRows;
	const visibleEntries = visibleRows.map( ( row ) => ( {
		row,
		index: rows.indexOf( row ),
	} ) );
	const blockProps = useBlockProps( {
		className: `lwb-data-table is-mobile-${ mobileMode }${
			stickyHeader ? ' has-sticky-header' : ''
		}`,
		style: { '--lwb-accent': safeAccent },
	} );
	const persist = ( nextColumns, nextRows ) =>
		setAttributes( normalizeDataTable( nextColumns, nextRows ) );
	const updateColumn = ( columnIndex, value ) => {
		const nextColumns = [ ...columns ];
		nextColumns[ columnIndex ] = value;
		persist( nextColumns, rows );
	};
	const moveColumn = ( fromIndex, toIndex ) => {
		if ( toIndex < 0 || toIndex >= columns.length ) {
			return;
		}
		const nextColumns = [ ...columns ];
		const [ movedColumn ] = nextColumns.splice( fromIndex, 1 );
		nextColumns.splice( toIndex, 0, movedColumn );
		const nextRows = rows.map( ( row ) => {
			const nextRow = [ ...row ];
			const [ movedCell ] = nextRow.splice( fromIndex, 1 );
			nextRow.splice( toIndex, 0, movedCell );
			return nextRow;
		} );
		persist( nextColumns, nextRows );
		setSortColumn( -1 );
	};
	const removeColumn = ( columnIndex ) => {
		if ( columns.length <= 2 ) {
			return;
		}
		persist(
			columns.filter( ( _, index ) => index !== columnIndex ),
			rows.map( ( row ) =>
				row.filter( ( _, index ) => index !== columnIndex )
			)
		);
		setSortColumn( -1 );
	};
	const updateCell = ( rowIndex, columnIndex, value ) => {
		const nextRows = rows.map( ( row ) => [ ...row ] );
		nextRows[ rowIndex ][ columnIndex ] = value;
		persist( columns, nextRows );
	};
	const moveRow = ( fromIndex, toIndex ) => {
		if ( toIndex < 0 || toIndex >= rows.length ) {
			return;
		}
		const nextRows = [ ...rows ];
		const [ movedRow ] = nextRows.splice( fromIndex, 1 );
		nextRows.splice( toIndex, 0, movedRow );
		persist( columns, nextRows );
	};
	const importPaste = () => {
		try {
			const imported = parseDataTablePaste( pasteValue );
			setAttributes( imported );
			setPasteError( '' );
			setPasteValue( '' );
			setSortColumn( -1 );
		} catch ( error ) {
			setPasteError(
				PASTE_ERRORS[ error.code ] ||
					__( 'The table could not be imported.', 'lineweb-blocks' )
			);
		}
	};
	const toggleSort = ( columnIndex ) => {
		if ( sortColumn === columnIndex ) {
			setSortDirection(
				sortDirection === 'ascending' ? 'descending' : 'ascending'
			);
		} else {
			setSortColumn( columnIndex );
			setSortDirection( 'ascending' );
		}
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Table controls', 'lineweb-blocks' ) }
					initialOpen
				>
					<ToggleControl
						label={ __( 'Enable search', 'lineweb-blocks' ) }
						checked={ showSearch }
						onChange={ ( value ) =>
							setAttributes( { showSearch: value } )
						}
					/>
					{ showSearch && (
						<TextControl
							__next40pxDefaultSize
							label={ __( 'Search label', 'lineweb-blocks' ) }
							value={ searchLabel }
							onChange={ ( value ) =>
								setAttributes( { searchLabel: value } )
							}
						/>
					) }
					<ToggleControl
						label={ __(
							'Enable column sorting',
							'lineweb-blocks'
						) }
						checked={ enableSorting }
						onChange={ ( value ) =>
							setAttributes( { enableSorting: value } )
						}
					/>
					<ToggleControl
						label={ __( 'Sticky table header', 'lineweb-blocks' ) }
						checked={ stickyHeader }
						onChange={ ( value ) =>
							setAttributes( { stickyHeader: value } )
						}
					/>
					<ToggleControl
						label={ __( 'Show table caption', 'lineweb-blocks' ) }
						checked={ showCaption }
						onChange={ ( value ) =>
							setAttributes( { showCaption: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Mobile display', 'lineweb-blocks' ) }
						value={ mobileMode }
						options={ [
							{
								label: __( 'Stacked cards', 'lineweb-blocks' ),
								value: 'cards',
							},
							{
								label: __(
									'Horizontal scroll',
									'lineweb-blocks'
								),
								value: 'scroll',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { mobileMode: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'No-results message', 'lineweb-blocks' ) }
						value={ noResultsLabel }
						onChange={ ( value ) =>
							setAttributes( { noResultsLabel: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Paste spreadsheet data', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
					<TextareaControl
						label={ __(
							'CSV, TSV, or semicolon data',
							'lineweb-blocks'
						) }
						help={ __(
							'Paste one header and up to one hundred rows with two to eight columns.',
							'lineweb-blocks'
						) }
						value={ pasteValue }
						onChange={ setPasteValue }
					/>
					{ pasteError && (
						<Notice status="error" isDismissible={ false }>
							{ pasteError }
						</Notice>
					) }
					<Button
						variant="secondary"
						disabled={ ! pasteValue.trim() }
						onClick={ importPaste }
					>
						{ __( 'Replace table from paste', 'lineweb-blocks' ) }
					</Button>
				</PanelBody>
				<PanelBody
					title={ __( 'Presentation', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Heading level', 'lineweb-blocks' ) }
						value={ String( headingLevel ) }
						options={ [ 2, 3, 4, 5 ].map( ( level ) => ( {
							label: `H${ level }`,
							value: String( level ),
						} ) ) }
						onChange={ ( value ) =>
							setAttributes( { headingLevel: Number( value ) } )
						}
					/>
					<p className="lwb-control-label">
						{ __( 'Accent color', 'lineweb-blocks' ) }
					</p>
					<ColorPalette
						colors={ ACCENTS.map( ( color ) => ( {
							name: color,
							color,
						} ) ) }
						value={ safeAccent }
						disableCustomColors
						clearable={ false }
						onChange={ ( value ) =>
							setAttributes( {
								accentColor: ACCENTS.includes( value )
									? value
									: ACCENTS[ 1 ],
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<header className="lwb-data-table__header">
					<RichText
						tagName="p"
						className="lwb-data-table__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-data-table__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-data-table__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</header>

				{ showSearch && (
					<TextControl
						__next40pxDefaultSize
						className="lwb-data-table__search"
						label={ searchLabel }
						type="search"
						value={ query }
						onChange={ setQuery }
					/>
				) }

				<div className="lwb-data-table__scroll">
					<table>
						<caption
							className={
								showCaption ? undefined : 'screen-reader-text'
							}
						>
							<RichText
								tagName="span"
								value={ caption }
								allowedFormats={ [] }
								onChange={ ( value ) =>
									setAttributes( { caption: value } )
								}
							/>
						</caption>
						<thead>
							<tr>
								{ columns.map( ( column, columnIndex ) => (
									<th
										scope="col"
										key={ `column-${ columnIndex }` }
									>
										<TextControl
											__next40pxDefaultSize
											label={ sprintf(
												/* translators: %d: table column number. */
												__(
													'Column %d',
													'lineweb-blocks'
												),
												columnIndex + 1
											) }
											hideLabelFromVision
											value={ column }
											onChange={ ( value ) =>
												updateColumn(
													columnIndex,
													value
												)
											}
										/>
										<div className="lwb-data-table__column-actions">
											<Button
												variant="tertiary"
												disabled={ columnIndex === 0 }
												onClick={ () =>
													moveColumn(
														columnIndex,
														columnIndex - 1
													)
												}
											>
												{ __(
													'Left',
													'lineweb-blocks'
												) }
											</Button>
											<Button
												variant="tertiary"
												disabled={
													columnIndex ===
													columns.length - 1
												}
												onClick={ () =>
													moveColumn(
														columnIndex,
														columnIndex + 1
													)
												}
											>
												{ __(
													'Right',
													'lineweb-blocks'
												) }
											</Button>
											{ enableSorting && (
												<Button
													variant="tertiary"
													onClick={ () =>
														toggleSort(
															columnIndex
														)
													}
												>
													{ __(
														'Sort',
														'lineweb-blocks'
													) }
												</Button>
											) }
											<Button
												variant="tertiary"
												isDestructive
												disabled={ columns.length <= 2 }
												onClick={ () =>
													removeColumn( columnIndex )
												}
											>
												{ __(
													'Remove',
													'lineweb-blocks'
												) }
											</Button>
										</div>
									</th>
								) ) }
								<th
									scope="col"
									className="lwb-data-table__row-actions-heading"
								>
									{ __( 'Row actions', 'lineweb-blocks' ) }
								</th>
							</tr>
						</thead>
						<tbody>
							{ visibleEntries.map( ( entry ) => (
								<tr key={ `row-${ entry.index }` }>
									{ entry.row.map( ( cell, columnIndex ) => (
										<td
											key={ `cell-${ entry.index }-${ columnIndex }` }
											data-label={
												columns[ columnIndex ]
											}
										>
											<TextControl
												__next40pxDefaultSize
												label={ `${
													columns[ columnIndex ]
												} ${ entry.index + 1 }` }
												hideLabelFromVision
												value={ cell }
												onChange={ ( value ) =>
													updateCell(
														entry.index,
														columnIndex,
														value
													)
												}
											/>
										</td>
									) ) }
									<td className="lwb-data-table__row-actions">
										<Button
											variant="tertiary"
											disabled={ entry.index === 0 }
											onClick={ () =>
												moveRow(
													entry.index,
													entry.index - 1
												)
											}
										>
											{ __( 'Up', 'lineweb-blocks' ) }
										</Button>
										<Button
											variant="tertiary"
											disabled={
												entry.index === rows.length - 1
											}
											onClick={ () =>
												moveRow(
													entry.index,
													entry.index + 1
												)
											}
										>
											{ __( 'Down', 'lineweb-blocks' ) }
										</Button>
										<Button
											variant="tertiary"
											isDestructive
											onClick={ () =>
												persist(
													columns,
													rows.filter(
														( _, index ) =>
															index !==
															entry.index
													)
												)
											}
										>
											{ __(
												'Remove row',
												'lineweb-blocks'
											) }
										</Button>
									</td>
								</tr>
							) ) }
						</tbody>
					</table>
				</div>
				{ visibleRows.length === 0 && (
					<p className="lwb-data-table__empty">{ noResultsLabel }</p>
				) }
				<div className="lwb-data-table__editor-actions">
					<Button
						variant="secondary"
						disabled={ rows.length >= MAXIMUM_ROWS }
						onClick={ () =>
							persist( columns, [
								...rows,
								Array.from(
									{ length: columns.length },
									() => ''
								),
							] )
						}
					>
						{ __( 'Add row', 'lineweb-blocks' ) }
					</Button>
					<Button
						variant="secondary"
						disabled={ columns.length >= MAXIMUM_COLUMNS }
						onClick={ () =>
							persist(
								[
									...columns,
									`Column ${ columns.length + 1 }`,
								],
								rows.map( ( row ) => [ ...row, '' ] )
							)
						}
					>
						{ __( 'Add column', 'lineweb-blocks' ) }
					</Button>
				</div>
			</section>
		</>
	);
}
