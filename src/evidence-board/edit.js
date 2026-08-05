import {
	ColorPalette,
	InnerBlocks,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { PanelBody, SelectControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const ALLOWED_BLOCKS = [ 'lineweb/evidence-item' ];
const DEFAULT_ACCENT = '#704264';
const ACCESSIBLE_ACCENTS = new Set( [
	'#b5472c',
	'#26547c',
	'#23613f',
	DEFAULT_ACCENT,
] );
const TEMPLATE = [
	[
		'lineweb/evidence-item',
		{
			kicker: 'Outcome',
			value: 'Add result',
			statement:
				'State one verified result with its unit and measurement period.',
			sourceLabel: 'Add source',
		},
	],
	[
		'lineweb/evidence-item',
		{
			kicker: 'Method',
			value: 'Explain baseline',
			statement:
				'Describe what changed, what it was compared with, and how it was measured.',
			sourceLabel: 'Add methodology',
		},
	],
	[
		'lineweb/evidence-item',
		{
			kicker: 'Freshness',
			value: 'Review date',
			statement:
				'Keep time-sensitive evidence current and visible to editors and readers.',
			sourceLabel: 'Add review owner',
		},
	],
];

export default function Edit( { attributes, setAttributes } ) {
	const { eyebrow, heading, headingLevel, description, accentColor } =
		attributes;
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCESSIBLE_ACCENTS.has( accentColor )
		? accentColor
		: DEFAULT_ACCENT;
	const blockProps = useBlockProps( {
		className: 'lwb-evidence',
		style: { '--lwb-accent': safeAccent },
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwb-evidence__items' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			orientation: 'horizontal',
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: TEMPLATE,
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Presentation', 'lineweb-blocks' ) }
					initialOpen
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
								color: '#23613f',
							},
							{
								name: __( 'Plum', 'lineweb-blocks' ),
								color: DEFAULT_ACCENT,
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
				<div className="lwb-evidence__header">
					<div>
						<RichText
							tagName="p"
							className="lwb-evidence__eyebrow"
							value={ eyebrow }
							allowedFormats={ [] }
							onChange={ ( value ) =>
								setAttributes( { eyebrow: value } )
							}
						/>
						<RichText
							tagName={ HeadingTag }
							className="lwb-evidence__heading"
							value={ heading }
							onChange={ ( value ) =>
								setAttributes( { heading: value } )
							}
						/>
					</div>
					<RichText
						tagName="p"
						className="lwb-evidence__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</div>

				<div { ...innerBlocksProps } />
			</section>
		</>
	);
}
