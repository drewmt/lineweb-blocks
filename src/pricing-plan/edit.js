import {
	BlockControls,
	InnerBlocks,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ToggleControl,
	ToolbarButton,
	ToolbarGroup,
} from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import { calculateAnnualSavings, formatPrice } from '../shared/format-price';

const ALLOWED_BLOCKS = [ 'core/list', 'core/buttons', 'core/paragraph' ];
const TEMPLATE = [
	[
		'core/list',
		{},
		[
			[ 'core/list-item', { content: 'First included feature' } ],
			[ 'core/list-item', { content: 'Second included feature' } ],
			[ 'core/list-item', { content: 'Third included feature' } ],
		],
	],
	[ 'core/buttons', {}, [ [ 'core/button', { text: 'Choose this plan' } ] ] ],
];

export default function Edit( { attributes, context, setAttributes } ) {
	const {
		name,
		description,
		monthlyPrice,
		annualPrice,
		featured,
		featuredLabel,
		ctaLabel,
		monthlyUrl,
		annualUrl,
	} = attributes;
	const billingMode =
		context[ 'lineweb-pricing/billingMode' ] || 'monthly-annual';
	const billingCycle =
		billingMode === 'single'
			? 'single'
			: context[ 'lineweb-pricing/billingCycle' ] || 'monthly';
	const parentHeadingLevel = Math.min(
		5,
		Math.max( 2, Number( context[ 'lineweb-pricing/headingLevel' ] ) || 2 )
	);
	const PlanHeading = `h${ parentHeadingLevel + 1 }`;
	const currency = context[ 'lineweb-pricing/currencySymbol' ] || '';
	const currencyPosition =
		context[ 'lineweb-pricing/currencyPosition' ] || 'before';
	let suffix = context[ 'lineweb-pricing/monthlySuffix' ] || '/ month';
	if ( billingCycle === 'annual' ) {
		suffix = context[ 'lineweb-pricing/annualSuffix' ] || '/ year';
	} else if ( billingCycle === 'single' ) {
		suffix = context[ 'lineweb-pricing/singleSuffix' ] || 'one time';
	}
	const price = formatPrice(
		billingCycle === 'annual' ? annualPrice : monthlyPrice,
		currency,
		currencyPosition
	);
	const annualSavings = calculateAnnualSavings( monthlyPrice, annualPrice );
	const savingsDisplay =
		annualSavings === null
			? ''
			: formatPrice( annualSavings, currency, currencyPosition );
	const activeUrl = billingCycle === 'annual' ? annualUrl : monthlyUrl;
	const savingsText = sprintf(
		/* translators: %s is the formatted saving compared with twelve monthly payments. */
		__(
			'Annual billing saves %s compared with 12 monthly payments.',
			'lineweb-blocks'
		),
		savingsDisplay
	);
	const blockProps = useBlockProps( {
		className: `lwp-plan${ featured ? ' is-featured' : '' }`,
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwp-plan__content' },
		{
			allowedBlocks: ALLOWED_BLOCKS,
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: TEMPLATE,
		}
	);

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						isPressed={ featured }
						label={ __( 'Mark as recommended', 'lineweb-blocks' ) }
						onClick={ () =>
							setAttributes( { featured: ! featured } )
						}
					>
						{ __( 'Recommended', 'lineweb-blocks' ) }
					</ToolbarButton>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody
					title={ __( 'Plan pricing', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Monthly price', 'lineweb-blocks' ) }
						help={ __(
							'Use a number or short text such as “Custom”.',
							'lineweb-blocks'
						) }
						value={ monthlyPrice }
						onChange={ ( value ) =>
							setAttributes( { monthlyPrice: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Annual price', 'lineweb-blocks' ) }
						value={ annualPrice }
						onChange={ ( value ) =>
							setAttributes( { annualPrice: value } )
						}
					/>
				</PanelBody>
				<PanelBody
					title={ __( 'Recommendation', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
					<ToggleControl
						label={ __( 'Feature this plan', 'lineweb-blocks' ) }
						checked={ featured }
						onChange={ ( value ) =>
							setAttributes( { featured: value } )
						}
					/>
					{ featured && (
						<TextControl
							__next40pxDefaultSize
							label={ __( 'Featured label', 'lineweb-blocks' ) }
							value={ featuredLabel }
							onChange={ ( value ) =>
								setAttributes( { featuredLabel: value } )
							}
						/>
					) }
				</PanelBody>
				<PanelBody
					title={ __( 'Billing destinations', 'lineweb-blocks' ) }
					initialOpen={ false }
				>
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
						label={
							billingMode === 'single'
								? __( 'Destination URL', 'lineweb-blocks' )
								: __(
										'Monthly destination URL',
										'lineweb-blocks'
								  )
						}
						value={ monthlyUrl }
						onChange={ ( value ) =>
							setAttributes( { monthlyUrl: value } )
						}
					/>
					{ billingMode === 'monthly-annual' && (
						<TextControl
							__next40pxDefaultSize
							type="url"
							label={ __(
								'Annual destination URL',
								'lineweb-blocks'
							) }
							value={ annualUrl }
							onChange={ ( value ) =>
								setAttributes( { annualUrl: value } )
							}
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<article { ...blockProps }>
				{ featured && featuredLabel && (
					<RichText
						tagName="p"
						className="lwp-plan__badge"
						value={ featuredLabel }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { featuredLabel: value } )
						}
					/>
				) }

				<RichText
					tagName={ PlanHeading }
					className="lwp-plan__name"
					value={ name }
					placeholder={ __( 'Plan name', 'lineweb-blocks' ) }
					onChange={ ( value ) => setAttributes( { name: value } ) }
				/>
				<RichText
					tagName="p"
					className="lwp-plan__description"
					value={ description }
					placeholder={ __(
						'Who is this plan for?',
						'lineweb-blocks'
					) }
					onChange={ ( value ) =>
						setAttributes( { description: value } )
					}
				/>

				<p
					className="lwp-plan__price"
					aria-live="polite"
					aria-atomic="true"
				>
					<span>{ price }</span>
					<small>{ suffix }</small>
				</p>
				{ billingMode === 'monthly-annual' &&
					annualSavings !== null && (
						<p className="lwp-plan__savings">{ savingsText }</p>
					) }
				{ ctaLabel && activeUrl && (
					<p className="lwp-plan__cycle-cta">
						<a href={ activeUrl }>{ ctaLabel }</a>
					</p>
				) }

				<div { ...innerBlocksProps } />
			</article>
		</>
	);
}
