import {
	ColorPalette,
	InnerBlocks,
	InspectorControls,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { __, sprintf } from '@wordpress/i18n';

import { collectResourceCategories } from '../shared/resources';

const TEMPLATE = [
	[
		'lineweb/resource-item',
		{
			title: 'Project launch checklist',
			description:
				'A practical checklist for the final review before publishing.',
			category: 'Guides',
			format: 'Checklist',
			linkLabel: 'Open checklist',
		},
	],
	[
		'lineweb/resource-item',
		{
			title: 'Support policy',
			description:
				'What support includes, expected response times, and escalation routes.',
			category: 'Policies',
			format: 'Web page',
			linkLabel: 'Read policy',
		},
	],
	[
		'lineweb/resource-item',
		{
			title: 'Content brief template',
			description:
				'A reusable starting point for goals, audience, evidence, and approvals.',
			category: 'Templates',
			format: 'Document',
			linkLabel: 'View template',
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
		showSearch,
		searchLabel,
		allLabel,
		emptyLabel,
		accentColor,
	} = attributes;
	const resources = useSelect(
		( select ) =>
			select( 'core/block-editor' )
				.getBlocks( clientId )
				.filter( ( block ) => block.name === 'lineweb/resource-item' )
				.map( ( block ) => block.attributes ),
		[ clientId ]
	);
	const categories = collectResourceCategories( resources );
	const HeadingTag = `h${ headingLevel }`;
	const safeAccent = ACCENTS.includes( accentColor )
		? accentColor
		: ACCENTS[ 3 ];
	const blockProps = useBlockProps( {
		className: 'lwb-resource-library',
		style: { '--lwb-accent': safeAccent },
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwb-resource-library__grid' },
		{
			allowedBlocks: [ 'lineweb/resource-item' ],
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: TEMPLATE,
		}
	);

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Library controls', 'lineweb-blocks' ) }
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
					<TextControl
						__next40pxDefaultSize
						label={ __( 'All-categories label', 'lineweb-blocks' ) }
						value={ allLabel }
						onChange={ ( value ) =>
							setAttributes( { allLabel: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'No-results message', 'lineweb-blocks' ) }
						value={ emptyLabel }
						onChange={ ( value ) =>
							setAttributes( { emptyLabel: value } )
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
						options={ [ 2, 3, 4 ].map( ( level ) => ( {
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
									: ACCENTS[ 3 ],
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<header className="lwb-resource-library__header">
					<RichText
						tagName="p"
						className="lwb-resource-library__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-resource-library__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-resource-library__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</header>
				<div className="lwb-resource-library__controls">
					{ showSearch && (
						<TextControl
							__next40pxDefaultSize
							label={ searchLabel }
							type="search"
							value=""
							disabled
							onChange={ () => undefined }
						/>
					) }
					<div className="lwb-resource-library__filters">
						<Button variant="secondary" isPressed disabled>
							{ allLabel }
						</Button>
						{ categories.map( ( value ) => (
							<Button key={ value } variant="secondary" disabled>
								{ value }
							</Button>
						) ) }
					</div>
					<p className="lwb-resource-library__status">
						{ sprintf(
							/* translators: 1: visible resources, 2: total resources. */
							__(
								'%1$d of %2$d resources shown',
								'lineweb-blocks'
							),
							resources.length,
							resources.length
						) }
					</p>
					<p className="lwb-resource-library__editor-note">
						{ __(
							'Search and filters become interactive on the published page.',
							'lineweb-blocks'
						) }
					</p>
				</div>
				<div { ...innerBlocksProps } />
			</section>
		</>
	);
}
