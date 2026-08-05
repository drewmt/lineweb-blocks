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
import { __, sprintf } from '@wordpress/i18n';
import { calculateChecklistProgress } from '../shared/checklist';

const TEMPLATE = [
	[
		'lineweb/checklist-group',
		{ heading: 'Information' },
		[
			[
				'lineweb/checklist-item',
				{ label: 'Goals are written clearly', required: true },
			],
			[
				'lineweb/checklist-item',
				{ label: 'A responsible owner is assigned', required: true },
			],
		],
	],
	[
		'lineweb/checklist-group',
		{ heading: 'Materials' },
		[
			[
				'lineweb/checklist-item',
				{ label: 'Required files are available', required: true },
			],
			[
				'lineweb/checklist-item',
				{ label: 'Optional references are organized', required: false },
			],
		],
	],
];
const ACCENTS = [ '#b5472c', '#26547c', '#23613f', '#704264' ];

export default function Edit( { attributes, clientId, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		progressLabel,
		completeMessage,
		accentColor,
	} = attributes;
	const items = useSelect(
		( select ) =>
			select( 'core/block-editor' )
				.getBlocks( clientId )
				.flatMap( ( group ) =>
					select( 'core/block-editor' )
						.getBlocks( group.clientId )
						.map( ( item ) => item.attributes )
				),
		[ clientId ]
	);
	const progress = calculateChecklistProgress( items );
	const progressText = sprintf(
		/* translators: 1: completed checklist items, 2: total checklist items. */
		__( '%1$d of %2$d items complete', 'lineweb-blocks' ),
		progress.completed,
		progress.total
	);
	const safeAccent = ACCENTS.includes( accentColor )
		? accentColor
		: '#23613f';
	const HeadingTag = `h${ headingLevel }`;
	const blockProps = useBlockProps( {
		className: 'lwb-checklist',
		style: { '--lwb-accent': safeAccent },
	} );
	const innerBlocksProps = useInnerBlocksProps(
		{ className: 'lwb-checklist__groups' },
		{
			allowedBlocks: [ 'lineweb/checklist-group' ],
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: TEMPLATE,
		}
	);
	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Checklist settings', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Progress label', 'lineweb-blocks' ) }
						value={ progressLabel }
						onChange={ ( value ) =>
							setAttributes( { progressLabel: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Completion message', 'lineweb-blocks' ) }
						value={ completeMessage }
						onChange={ ( value ) =>
							setAttributes( { completeMessage: value } )
						}
					/>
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
									: '#23613f',
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<section { ...blockProps }>
				<header>
					<RichText
						tagName="p"
						className="lwb-checklist__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-checklist__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-checklist__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</header>
				<div className="lwb-checklist__progress">
					<div>
						<span>{ progressLabel }</span>
						<strong>{ progress.percent }%</strong>
					</div>
					<progress
						max={ Math.max( progress.total, 1 ) }
						value={ progress.completed }
					/>
					<p>{ progressText }</p>
				</div>
				<div { ...innerBlocksProps } />
				<button type="button" className="lwb-checklist__reset">
					{ __( 'Reset checklist', 'lineweb-blocks' ) }
				</button>
				<p
					className="lwb-checklist__complete"
					hidden={ progress.percent !== 100 }
				>
					{ completeMessage }
				</p>
			</section>
		</>
	);
}
