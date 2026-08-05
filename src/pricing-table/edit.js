import {
	ColorPalette,
	InnerBlocks,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	RadioControl,
	SelectControl,
	TextControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const ALLOWED_BLOCKS = [ 'lineweb/pricing-plan' ];
const DEFAULT_ACCENT = '#b5472c';
const ACCESSIBLE_ACCENTS = new Set( [
	DEFAULT_ACCENT,
	'#26547c',
	'#23613f',
	'#704264',
] );

const TEMPLATE = [
	[
		'lineweb/pricing-plan',
		{
			name: 'Starter',
			description:
				'For focused teams shipping their first repeatable workflow.',
			monthlyPrice: '29',
			annualPrice: '290',
		},
		[
			[
				'core/list',
				{},
				[
					[ 'core/list-item', { content: 'One focused workspace' } ],
					[ 'core/list-item', { content: 'Core reporting' } ],
					[ 'core/list-item', { content: 'Email support' } ],
				],
			],
			[
				'core/buttons',
				{},
				[ [ 'core/button', { text: 'Choose Starter' } ] ],
			],
		],
	],
	[
		'lineweb/pricing-plan',
		{
			name: 'Growth',
			description:
				'For growing teams that need more control and shared context.',
			monthlyPrice: '79',
			annualPrice: '790',
			featured: true,
			featuredLabel: 'Recommended',
		},
		[
			[
				'core/list',
				{},
				[
					[ 'core/list-item', { content: 'Unlimited workspaces' } ],
					[ 'core/list-item', { content: 'Advanced reporting' } ],
					[ 'core/list-item', { content: 'Priority support' } ],
				],
			],
			[
				'core/buttons',
				{},
				[ [ 'core/button', { text: 'Choose Growth' } ] ],
			],
		],
	],
	[
		'lineweb/pricing-plan',
		{
			name: 'Scale',
			description:
				'For established organizations with tailored requirements.',
			monthlyPrice: 'Custom',
			annualPrice: 'Custom',
		},
		[
			[
				'core/list',
				{},
				[
					[ 'core/list-item', { content: 'Custom governance' } ],
					[ 'core/list-item', { content: 'Migration support' } ],
					[ 'core/list-item', { content: 'Dedicated guidance' } ],
				],
			],
			[
				'core/buttons',
				{},
				[ [ 'core/button', { text: 'Talk to us' } ] ],
			],
		],
	],
];

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		billingCycle,
		billingMode,
		monthlyLabel,
		annualLabel,
		annualNote,
		currencySymbol,
		currencyPosition,
		monthlySuffix,
		annualSuffix,
		singleSuffix,
		accentColor,
	} = attributes;
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCESSIBLE_ACCENTS.has( accentColor )
		? accentColor
		: DEFAULT_ACCENT;
	const blockProps = useBlockProps( {
		className: 'lwp-pricing',
		style: { '--lwp-accent': safeAccent },
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwp-pricing__plans' },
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
					title={ __( 'Billing controls', 'lineweb-blocks' ) }
					initialOpen
				>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Billing display', 'lineweb-blocks' ) }
						value={ billingMode }
						options={ [
							{
								label: __(
									'Monthly and annual switch',
									'lineweb-blocks'
								),
								value: 'monthly-annual',
							},
							{
								label: __( 'Single price', 'lineweb-blocks' ),
								value: 'single',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { billingMode: value } )
						}
					/>
					{ billingMode === 'monthly-annual' ? (
						<>
							<RadioControl
								label={ __(
									'Default billing period',
									'lineweb-blocks'
								) }
								selected={ billingCycle }
								options={ [
									{
										label: __(
											'Monthly',
											'lineweb-blocks'
										),
										value: 'monthly',
									},
									{
										label: __( 'Annual', 'lineweb-blocks' ),
										value: 'annual',
									},
								] }
								onChange={ ( value ) =>
									setAttributes( { billingCycle: value } )
								}
							/>
							<TextControl
								__next40pxDefaultSize
								label={ __(
									'Monthly label',
									'lineweb-blocks'
								) }
								value={ monthlyLabel }
								onChange={ ( value ) =>
									setAttributes( { monthlyLabel: value } )
								}
							/>
							<TextControl
								__next40pxDefaultSize
								label={ __( 'Annual label', 'lineweb-blocks' ) }
								value={ annualLabel }
								onChange={ ( value ) =>
									setAttributes( { annualLabel: value } )
								}
							/>
							<TextControl
								__next40pxDefaultSize
								label={ __(
									'Annual helper text',
									'lineweb-blocks'
								) }
								value={ annualNote }
								onChange={ ( value ) =>
									setAttributes( { annualNote: value } )
								}
							/>
						</>
					) : (
						<TextControl
							__next40pxDefaultSize
							label={ __(
								'Single-price suffix',
								'lineweb-blocks'
							) }
							value={ singleSuffix }
							onChange={ ( value ) =>
								setAttributes( { singleSuffix: value } )
							}
						/>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Price format', 'lineweb-blocks' ) }
					initialOpen={ false }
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
								label: __(
									'Before the price',
									'lineweb-blocks'
								),
								value: 'before',
							},
							{
								label: __(
									'After the price',
									'lineweb-blocks'
								),
								value: 'after',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { currencyPosition: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Monthly suffix', 'lineweb-blocks' ) }
						value={ monthlySuffix }
						onChange={ ( value ) =>
							setAttributes( { monthlySuffix: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Annual suffix', 'lineweb-blocks' ) }
						value={ annualSuffix }
						onChange={ ( value ) =>
							setAttributes( { annualSuffix: value } )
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
					<p className="lwp-pricing__control-label">
						{ __( 'Accent color', 'lineweb-blocks' ) }
					</p>
					<ColorPalette
						colors={ [
							{
								name: __( 'Terracotta', 'lineweb-blocks' ),
								color: DEFAULT_ACCENT,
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
				<div className="lwp-pricing__header">
					<div className="lwp-pricing__intro">
						<RichText
							tagName="p"
							className="lwp-pricing__eyebrow"
							value={ eyebrow }
							allowedFormats={ [] }
							placeholder={ __(
								'Short eyebrow',
								'lineweb-blocks'
							) }
							onChange={ ( value ) =>
								setAttributes( { eyebrow: value } )
							}
						/>
						<RichText
							tagName={ HeadingTag }
							className="lwp-pricing__heading"
							value={ heading }
							placeholder={ __(
								'Pricing heading',
								'lineweb-blocks'
							) }
							onChange={ ( value ) =>
								setAttributes( { heading: value } )
							}
						/>
						<RichText
							tagName="p"
							className="lwp-pricing__description"
							value={ description }
							placeholder={ __(
								'Describe the plans',
								'lineweb-blocks'
							) }
							onChange={ ( value ) =>
								setAttributes( { description: value } )
							}
						/>
					</div>

					{ billingMode === 'monthly-annual' && (
						<div
							className="lwp-pricing__billing"
							role="group"
							aria-label={ __(
								'Billing period',
								'lineweb-blocks'
							) }
						>
							<button
								type="button"
								className={
									billingCycle === 'monthly'
										? 'is-active'
										: ''
								}
								aria-pressed={ billingCycle === 'monthly' }
								onClick={ () =>
									setAttributes( { billingCycle: 'monthly' } )
								}
							>
								{ monthlyLabel }
							</button>
							<button
								type="button"
								className={
									billingCycle === 'annual' ? 'is-active' : ''
								}
								aria-pressed={ billingCycle === 'annual' }
								onClick={ () =>
									setAttributes( { billingCycle: 'annual' } )
								}
							>
								<span>{ annualLabel }</span>
								{ annualNote && <small>{ annualNote }</small> }
							</button>
						</div>
					) }
				</div>

				<div { ...innerBlocksProps } />
			</section>
		</>
	);
}
