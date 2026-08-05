import {
	ColorPalette,
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import {
	calculateRoi,
	clampNumber,
	formatAmount,
	formatPayback,
	formatPercent,
} from '../shared/roi';

const DEFAULT_ACCENT = '#23613f';
const ACCESSIBLE_ACCENTS = new Set( [
	'#b5472c',
	'#26547c',
	DEFAULT_ACCENT,
	'#704264',
] );

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		monthlyCost,
		monthlyValue,
		setupCost,
		months,
		currencySymbol,
		currencyPosition,
		monthlyCostLabel,
		monthlyValueLabel,
		setupCostLabel,
		monthsInputLabel,
		roiResultLabel,
		totalCostLabel,
		netReturnLabel,
		paybackLabel,
		disclaimer,
		accentColor,
	} = attributes;
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCESSIBLE_ACCENTS.has( accentColor )
		? accentColor
		: DEFAULT_ACCENT;
	const results = calculateRoi(
		monthlyCost,
		monthlyValue,
		setupCost,
		months
	);
	const blockProps = useBlockProps( {
		className: 'lwb-roi',
		style: { '--lwb-accent': safeAccent },
	} );
	const setNumber = ( key, value, minimum, maximum, fallback ) => {
		setAttributes( {
			[ key ]: clampNumber( value, minimum, maximum, fallback ),
		} );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Starting preset', 'lineweb-blocks' ) }
					initialOpen
				>
					<SelectControl
						__next40pxDefaultSize
						label={ __(
							'Apply example assumptions',
							'lineweb-blocks'
						) }
						value="custom"
						options={ [
							{
								label: __( 'Custom values', 'lineweb-blocks' ),
								value: 'custom',
							},
							{
								label: __(
									'Service investment',
									'lineweb-blocks'
								),
								value: 'service',
							},
							{
								label: __(
									'Process automation',
									'lineweb-blocks'
								),
								value: 'automation',
							},
							{
								label: __(
									'Campaign planning',
									'lineweb-blocks'
								),
								value: 'campaign',
							},
						] }
						onChange={ ( value ) => {
							const presets = {
								service: {
									monthlyCost: 1800,
									monthlyValue: 3200,
									setupCost: 2500,
									months: 12,
								},
								automation: {
									monthlyCost: 900,
									monthlyValue: 2600,
									setupCost: 5000,
									months: 18,
								},
								campaign: {
									monthlyCost: 3000,
									monthlyValue: 4800,
									setupCost: 1200,
									months: 6,
								},
							};
							if ( presets[ value ] ) {
								setAttributes( presets[ value ] );
							}
						} }
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Number format', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Currency symbol', 'lineweb-blocks' ) }
						value={ currencySymbol }
						onChange={ ( value ) =>
							setAttributes( { currencySymbol: value } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Currency position', 'lineweb-blocks' ) }
						value={ currencyPosition }
						options={ [
							{
								label: __( 'Before amount', 'lineweb-blocks' ),
								value: 'before',
							},
							{
								label: __( 'After amount', 'lineweb-blocks' ),
								value: 'after',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { currencyPosition: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Calculator labels', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
					{ [
						[
							'monthlyCostLabel',
							monthlyCostLabel,
							__( 'Monthly cost label', 'lineweb-blocks' ),
						],
						[
							'monthlyValueLabel',
							monthlyValueLabel,
							__( 'Monthly value label', 'lineweb-blocks' ),
						],
						[
							'setupCostLabel',
							setupCostLabel,
							__( 'One-time cost label', 'lineweb-blocks' ),
						],
						[
							'monthsInputLabel',
							monthsInputLabel,
							__( 'Time-horizon label', 'lineweb-blocks' ),
						],
						[
							'roiResultLabel',
							roiResultLabel,
							__( 'ROI result label', 'lineweb-blocks' ),
						],
						[
							'totalCostLabel',
							totalCostLabel,
							__( 'Investment result label', 'lineweb-blocks' ),
						],
						[
							'netReturnLabel',
							netReturnLabel,
							__( 'Net-return label', 'lineweb-blocks' ),
						],
						[
							'paybackLabel',
							paybackLabel,
							__( 'Payback label', 'lineweb-blocks' ),
						],
					].map( ( [ key, value, label ] ) => (
						<TextControl
							key={ key }
							__next40pxDefaultSize
							label={ label }
							value={ value }
							onChange={ ( nextValue ) =>
								setAttributes( { [ key ]: nextValue } )
							}
						/>
					) ) }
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
								color: '#26547c',
							},
							{
								name: __( 'Forest', 'lineweb-blocks' ),
								color: DEFAULT_ACCENT,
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
				<div className="lwb-roi__intro">
					<RichText
						tagName="p"
						className="lwb-roi__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-roi__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-roi__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</div>

				<div className="lwb-roi__workbench">
					<div className="lwb-roi__inputs">
						<TextControl
							__next40pxDefaultSize
							type="number"
							label={ monthlyCostLabel }
							value={ String( monthlyCost ) }
							onChange={ ( value ) =>
								setNumber(
									'monthlyCost',
									value,
									0,
									100000000,
									monthlyCost
								)
							}
						/>
						<TextControl
							__next40pxDefaultSize
							type="number"
							label={ monthlyValueLabel }
							value={ String( monthlyValue ) }
							onChange={ ( value ) =>
								setNumber(
									'monthlyValue',
									value,
									0,
									100000000,
									monthlyValue
								)
							}
						/>
						<TextControl
							__next40pxDefaultSize
							type="number"
							label={ setupCostLabel }
							value={ String( setupCost ) }
							onChange={ ( value ) =>
								setNumber(
									'setupCost',
									value,
									0,
									100000000,
									setupCost
								)
							}
						/>
						<TextControl
							__next40pxDefaultSize
							type="number"
							label={ monthsInputLabel }
							value={ String( months ) }
							onChange={ ( value ) =>
								setNumber( 'months', value, 1, 120, months )
							}
						/>
					</div>

					<div className="lwb-roi__results" aria-live="polite">
						<p className="lwb-roi__result lwb-roi__result--hero">
							<span>{ roiResultLabel }</span>
							<strong>{ formatPercent( results.roi ) }</strong>
						</p>
						<p className="lwb-roi__result">
							<span>{ totalCostLabel }</span>
							<strong>
								{ formatAmount(
									results.totalCost,
									currencySymbol,
									currencyPosition
								) }
							</strong>
						</p>
						<p
							className={ `lwb-roi__result${
								results.netReturn < 0 ? ' is-negative' : ''
							}` }
						>
							<span>{ netReturnLabel }</span>
							<strong>
								{ formatAmount(
									results.netReturn,
									currencySymbol,
									currencyPosition
								) }
							</strong>
						</p>
						<p className="lwb-roi__result">
							<span>{ paybackLabel }</span>
							<strong>
								{ results.paybackMonths === null
									? __( 'Not reached', 'lineweb-blocks' )
									: `${ formatPayback(
											results.paybackMonths,
											__(
												'Not reached',
												'lineweb-blocks'
											)
									  ) } ${ __(
											'months',
											'lineweb-blocks'
									  ) }` }
							</strong>
						</p>
					</div>
				</div>

				<RichText
					tagName="p"
					className="lwb-roi__disclaimer"
					value={ disclaimer }
					onChange={ ( value ) =>
						setAttributes( { disclaimer: value } )
					}
				/>
			</section>
		</>
	);
}
