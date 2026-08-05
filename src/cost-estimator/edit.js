import {
	ColorPalette,
	InnerBlocks,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl, TextControl } from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { __ } from '@wordpress/i18n';

import { calculateCostTotals } from '../shared/cost';
import { formatPrice } from '../shared/format-price';

const TEMPLATE = [
	[
		'lineweb/cost-item',
		{ label: 'Core service', minCost: 800, maxCost: 1200 },
	],
	[
		'lineweb/cost-item',
		{
			label: 'Content preparation',
			optional: true,
			enabled: false,
			minCost: 250,
			maxCost: 500,
		},
	],
	[
		'lineweb/cost-item',
		{
			label: 'Training session',
			optional: true,
			enabled: false,
			minCost: 180,
			maxCost: 180,
		},
	],
];
const ACCENTS = [ '#b5472c', '#26547c', '#23613f', '#704264' ];

export default function Edit( { attributes, clientId, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		currencySymbol,
		currencyPosition,
		minimumLabel,
		disclaimer,
		ctaLabel,
		ctaUrl,
		accentColor,
	} = attributes;
	const childAttributes = useSelect(
		( select ) =>
			select( 'core/block-editor' )
				.getBlocks( clientId )
				.map( ( block ) => block.attributes ),
		[ clientId ]
	);
	const totals = calculateCostTotals( childAttributes );
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCENTS.includes( accentColor )
		? accentColor
		: ACCENTS[ 0 ];
	const blockProps = useBlockProps( {
		className: 'lwb-cost',
		style: { '--lwb-accent': safeAccent },
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwb-cost__items' },
		{
			allowedBlocks: [ 'lineweb/cost-item' ],
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: TEMPLATE,
		}
	);
	const totalText =
		totals.minimum === totals.maximum
			? formatPrice( totals.minimum, currencySymbol, currencyPosition )
			: `${ formatPrice(
					totals.minimum,
					currencySymbol,
					currencyPosition
			  ) } – ${ formatPrice(
					totals.maximum,
					currencySymbol,
					currencyPosition
			  ) }`;

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Estimate settings', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __(
							'Currency symbol or code',
							'lineweb-blocks'
						) }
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
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Total label', 'lineweb-blocks' ) }
						value={ minimumLabel }
						onChange={ ( value ) =>
							setAttributes( { minimumLabel: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'CTA label', 'lineweb-blocks' ) }
						value={ ctaLabel }
						onChange={ ( value ) =>
							setAttributes( { ctaLabel: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						type="url"
						label={ __( 'CTA URL', 'lineweb-blocks' ) }
						value={ ctaUrl }
						onChange={ ( value ) =>
							setAttributes( { ctaUrl: value } )
						}
					/>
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
					<ColorPalette
						colors={ ACCENTS.map( ( color, index ) => ( {
							name: [ 'Terracotta', 'Ocean', 'Forest', 'Plum' ][
								index
							],
							color,
						} ) ) }
						value={ safeAccent }
						disableCustomColors
						clearable={ false }
						onChange={ ( value ) =>
							setAttributes( {
								accentColor: ACCENTS.includes( value )
									? value
									: ACCENTS[ 0 ],
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<section { ...blockProps }>
				<header className="lwb-cost__header">
					<RichText
						tagName="p"
						className="lwb-cost__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-cost__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-cost__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</header>
				<div { ...innerBlocksProps } />
				<div className="lwb-cost__summary">
					<span>{ minimumLabel }</span>
					<strong>{ totalText }</strong>
					<button type="button">
						{ __( 'Reset optional items', 'lineweb-blocks' ) }
					</button>
				</div>
				<RichText
					tagName="p"
					className="lwb-cost__disclaimer"
					value={ disclaimer }
					onChange={ ( value ) =>
						setAttributes( { disclaimer: value } )
					}
				/>
				{ ctaLabel && ctaUrl && (
					<p className="lwb-cost__cta">
						<a href={ ctaUrl }>{ ctaLabel }</a>
					</p>
				) }
			</section>
		</>
	);
}
