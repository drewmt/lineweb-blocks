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
import { __ } from '@wordpress/i18n';

import {
	matrixRowIsDifferent,
	moveMatrixRow,
	normalizeMatrixRows,
	normalizeOptionLabels,
	parseMatrixPaste,
} from '../shared/matrix';

const DEFAULT_ACCENT = '#26547c';
const ACCESSIBLE_ACCENTS = new Set( [
	'#b5472c',
	DEFAULT_ACCENT,
	'#23613f',
	'#704264',
] );
const LEGACY_FEATURED = { none: -1, one: 0, two: 1, three: 2 };

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		optionOneLabel,
		optionTwoLabel,
		optionThreeLabel,
		optionLabels: rawOptionLabels,
		featuredOption,
		featuredOptionIndex,
		enableDifferenceFilter,
		filterLabel,
		rows: rawRows,
		accentColor,
	} = attributes;
	const [ differencesOnly, setDifferencesOnly ] = useState( false );
	const [ pasteValue, setPasteValue ] = useState( '' );
	const [ pasteError, setPasteError ] = useState( '' );
	const optionLabels = normalizeOptionLabels( rawOptionLabels, [
		optionOneLabel,
		optionTwoLabel,
		optionThreeLabel,
	] );
	const rows = normalizeMatrixRows( rawRows, optionLabels.length );
	const resolvedFeatured =
		Number.isInteger( featuredOptionIndex ) && featuredOptionIndex >= 0
			? Math.min( featuredOptionIndex, optionLabels.length - 1 )
			: ( LEGACY_FEATURED[ featuredOption ] ?? -1 );
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCESSIBLE_ACCENTS.has( accentColor )
		? accentColor
		: DEFAULT_ACCENT;
	const blockProps = useBlockProps( {
		className: 'lwb-matrix',
		style: { '--lwb-accent': safeAccent },
	} );
	const persistOptions = (
		nextLabels,
		nextRows = rows,
		nextFeatured = resolvedFeatured
	) => {
		setAttributes( {
			optionLabels: nextLabels,
			rows: normalizeMatrixRows( nextRows, nextLabels.length ),
			featuredOptionIndex:
				nextFeatured >= 0 && nextFeatured < nextLabels.length
					? nextFeatured
					: -1,
		} );
	};
	const updateRow = ( rowIndex, nextRow ) => {
		const nextRows = [ ...rows ];
		nextRows[ rowIndex ] = nextRow;
		setAttributes( { rows: nextRows } );
	};
	const updateValue = ( rowIndex, valueIndex, value ) => {
		const row = rows[ rowIndex ];
		const values = [ ...row.values ];
		values[ valueIndex ] = value;
		updateRow( rowIndex, { ...row, values } );
	};
	const addRow = () => {
		if ( rows.length >= 20 ) {
			return;
		}
		setAttributes( {
			rows: [
				...rows,
				{
					id: `row-${ Date.now().toString( 36 ) }`,
					feature: __( 'New feature', 'lineweb-blocks' ),
					values: Array.from(
						{ length: optionLabels.length },
						() => ''
					),
				},
			],
		} );
	};
	const importPaste = () => {
		try {
			const imported = parseMatrixPaste( pasteValue );
			persistOptions( imported.labels, imported.rows, -1 );
			setPasteError( '' );
			setPasteValue( '' );
		} catch ( error ) {
			setPasteError( error.message );
		}
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Comparison settings', 'lineweb-blocks' ) }
					initialOpen
				>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Highlighted option', 'lineweb-blocks' ) }
						value={ String( resolvedFeatured ) }
						options={ [
							{
								label: __( 'None', 'lineweb-blocks' ),
								value: '-1',
							},
							...optionLabels.map( ( label, index ) => ( {
								label,
								value: String( index ),
							} ) ),
						] }
						onChange={ ( value ) =>
							setAttributes( {
								featuredOptionIndex: Number( value ),
							} )
						}
					/>
					<ToggleControl
						label={ __(
							'Enable differences filter',
							'lineweb-blocks'
						) }
						checked={ enableDifferenceFilter }
						onChange={ ( value ) =>
							setAttributes( { enableDifferenceFilter: value } )
						}
					/>
					{ enableDifferenceFilter && (
						<TextControl
							__next40pxDefaultSize
							label={ __( 'Filter label', 'lineweb-blocks' ) }
							value={ filterLabel }
							onChange={ ( value ) =>
								setAttributes( { filterLabel: value } )
							}
						/>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Paste table', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
					<TextareaControl
						label={ __(
							'CSV or tab-separated table',
							'lineweb-blocks'
						) }
						help={ __(
							'The first column contains feature names. The header must contain two to five option names.',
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
						colors={ [
							{
								name: __( 'Terracotta', 'lineweb-blocks' ),
								color: '#b5472c',
							},
							{
								name: __( 'Ocean', 'lineweb-blocks' ),
								color: DEFAULT_ACCENT,
							},
							{
								name: __( 'Forest', 'lineweb-blocks' ),
								color: '#23613f',
							},
							{
								name: __( 'Plum', 'lineweb-blocks' ),
								color: '#704264',
							},
						] }
						value={ safeAccent }
						disableCustomColors
						clearable={ false }
						onChange={ ( value ) =>
							setAttributes( {
								accentColor: ACCESSIBLE_ACCENTS.has( value )
									? value
									: DEFAULT_ACCENT,
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<div className="lwb-matrix__header">
					<div>
						<RichText
							tagName="p"
							className="lwb-matrix__eyebrow"
							value={ eyebrow }
							allowedFormats={ [] }
							onChange={ ( value ) =>
								setAttributes( { eyebrow: value } )
							}
						/>
						<RichText
							tagName={ HeadingTag }
							className="lwb-matrix__heading"
							value={ heading }
							onChange={ ( value ) =>
								setAttributes( { heading: value } )
							}
						/>
					</div>
					<RichText
						tagName="p"
						className="lwb-matrix__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</div>

				{ enableDifferenceFilter && (
					<div className="lwb-matrix__filter">
						<Button
							variant="secondary"
							isPressed={ differencesOnly }
							onClick={ () =>
								setDifferencesOnly( ! differencesOnly )
							}
						>
							{ filterLabel }
						</Button>
					</div>
				) }
				<p className="lwb-matrix__scroll-hint">
					{ __(
						'Scroll horizontally to compare all options.',
						'lineweb-blocks'
					) }
				</p>

				<div className="lwb-matrix__scroll">
					<table>
						<caption className="screen-reader-text">
							{ heading }
						</caption>
						<thead>
							<tr>
								<th scope="col">
									{ __( 'Feature', 'lineweb-blocks' ) }
								</th>
								{ optionLabels.map( ( label, index ) => (
									<th
										key={ `option-${ index }` }
										scope="col"
										className={
											resolvedFeatured === index
												? 'is-featured'
												: undefined
										}
									>
										<TextControl
											__next40pxDefaultSize
											label={ __(
												'Option label',
												'lineweb-blocks'
											) }
											hideLabelFromVision
											value={ label }
											onChange={ ( value ) => {
												const next = [
													...optionLabels,
												];
												next[ index ] = value;
												persistOptions( next );
											} }
										/>
										{ optionLabels.length > 2 && (
											<Button
												variant="tertiary"
												isDestructive
												onClick={ () => {
													const nextLabels =
														optionLabels.filter(
															(
																_,
																optionIndex
															) =>
																optionIndex !==
																index
														);
													const nextRows = rows.map(
														( row ) => ( {
															...row,
															values: row.values.filter(
																(
																	_,
																	valueIndex
																) =>
																	valueIndex !==
																	index
															),
														} )
													);
													let nextFeatured =
														resolvedFeatured;
													if (
														resolvedFeatured ===
														index
													) {
														nextFeatured = -1;
													} else if (
														resolvedFeatured > index
													) {
														nextFeatured =
															resolvedFeatured -
															1;
													}
													persistOptions(
														nextLabels,
														nextRows,
														nextFeatured
													);
												} }
											>
												{ __(
													'Remove option',
													'lineweb-blocks'
												) }
											</Button>
										) }
									</th>
								) ) }
							</tr>
						</thead>
						<tbody>
							{ rows.map( ( row, rowIndex ) => {
								if (
									differencesOnly &&
									! matrixRowIsDifferent(
										row,
										optionLabels.length
									)
								) {
									return null;
								}
								return (
									<tr key={ row.id }>
										<th scope="row">
											<TextControl
												__next40pxDefaultSize
												label={ __(
													'Feature',
													'lineweb-blocks'
												) }
												hideLabelFromVision
												value={ row.feature }
												onChange={ ( value ) =>
													updateRow( rowIndex, {
														...row,
														feature: value,
													} )
												}
											/>
											<div className="lwb-matrix__row-actions">
												<Button
													variant="tertiary"
													disabled={ rowIndex === 0 }
													onClick={ () =>
														setAttributes( {
															rows: moveMatrixRow(
																rows,
																rowIndex,
																rowIndex - 1
															),
														} )
													}
												>
													{ __(
														'Up',
														'lineweb-blocks'
													) }
												</Button>
												<Button
													variant="tertiary"
													disabled={
														rowIndex ===
														rows.length - 1
													}
													onClick={ () =>
														setAttributes( {
															rows: moveMatrixRow(
																rows,
																rowIndex,
																rowIndex + 1
															),
														} )
													}
												>
													{ __(
														'Down',
														'lineweb-blocks'
													) }
												</Button>
												<Button
													variant="tertiary"
													isDestructive
													onClick={ () =>
														setAttributes( {
															rows: rows.filter(
																( _, index ) =>
																	index !==
																	rowIndex
															),
														} )
													}
												>
													{ __(
														'Remove',
														'lineweb-blocks'
													) }
												</Button>
											</div>
										</th>
										{ row.values.map(
											( value, valueIndex ) => (
												<td
													key={ `${ row.id }-${ valueIndex }` }
													className={
														resolvedFeatured ===
														valueIndex
															? 'is-featured'
															: undefined
													}
												>
													<TextControl
														__next40pxDefaultSize
														label={ `${ optionLabels[ valueIndex ] }: ${ row.feature }` }
														hideLabelFromVision
														value={ value }
														onChange={ (
															nextValue
														) =>
															updateValue(
																rowIndex,
																valueIndex,
																nextValue
															)
														}
													/>
												</td>
											)
										) }
									</tr>
								);
							} ) }
						</tbody>
					</table>
				</div>
				<div className="lwb-matrix__add-row">
					<Button
						variant="primary"
						disabled={ rows.length >= 20 }
						onClick={ addRow }
					>
						{ __( 'Add comparison row', 'lineweb-blocks' ) }
					</Button>
					<Button
						variant="secondary"
						disabled={ optionLabels.length >= 5 }
						onClick={ () =>
							persistOptions( [
								...optionLabels,
								__( 'New option', 'lineweb-blocks' ),
							] )
						}
					>
						{ __( 'Add option', 'lineweb-blocks' ) }
					</Button>
				</div>
			</section>
		</>
	);
}
