import {
	ColorPalette,
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import { moveProsConsItem, normalizeProsConsItems } from '../shared/pros-cons';

const ACCENTS = [ '#b5472c', '#26547c', '#23613f', '#704264' ];

function ItemEditor( { items, label, onChange } ) {
	const update = ( index, value ) => {
		const nextItems = [ ...items ];
		nextItems[ index ] = value;
		onChange( nextItems );
	};

	return (
		<div className="lwb-pros-cons__editor-list">
			{ items.map( ( item, index ) => (
				<div
					className="lwb-pros-cons__editor-item"
					key={ `${ label }-${ index }` }
				>
					<TextControl
						__next40pxDefaultSize
						label={ sprintf(
							/* translators: 1: list label, 2: item number. */
							__( '%1$s item %2$d', 'lineweb-blocks' ),
							label,
							index + 1
						) }
						hideLabelFromVision
						value={ item }
						onChange={ ( value ) => update( index, value ) }
					/>
					<div className="lwb-pros-cons__item-actions">
						<Button
							variant="tertiary"
							disabled={ index === 0 }
							onClick={ () =>
								onChange(
									moveProsConsItem( items, index, index - 1 )
								)
							}
						>
							{ __( 'Up', 'lineweb-blocks' ) }
						</Button>
						<Button
							variant="tertiary"
							disabled={ index === items.length - 1 }
							onClick={ () =>
								onChange(
									moveProsConsItem( items, index, index + 1 )
								)
							}
						>
							{ __( 'Down', 'lineweb-blocks' ) }
						</Button>
						<Button
							variant="tertiary"
							isDestructive
							disabled={ items.length <= 1 }
							onClick={ () =>
								onChange(
									items.filter(
										( _, itemIndex ) => itemIndex !== index
									)
								)
							}
						>
							{ __( 'Remove', 'lineweb-blocks' ) }
						</Button>
					</div>
				</div>
			) ) }
			<Button
				variant="secondary"
				disabled={ items.length >= 10 }
				onClick={ () =>
					onChange( [
						...items,
						__( 'New point', 'lineweb-blocks' ),
					] )
				}
			>
				{ sprintf(
					/* translators: %s: list label. */
					__( 'Add to %s', 'lineweb-blocks' ),
					label
				) }
			</Button>
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const {
		eyebrow,
		heading,
		headingLevel,
		description,
		prosTitle,
		consTitle,
		showVerdict,
		verdictTitle,
		verdict,
		bestForLabel,
		bestFor,
		accentColor,
	} = attributes;
	const pros = normalizeProsConsItems(
		attributes.pros,
		__( 'New advantage', 'lineweb-blocks' )
	);
	const cons = normalizeProsConsItems(
		attributes.cons,
		__( 'New consideration', 'lineweb-blocks' )
	);
	const safeAccent = ACCENTS.includes( accentColor )
		? accentColor
		: ACCENTS[ 0 ];
	const HeadingTag = `h${ headingLevel }`;
	const ListHeadingTag = `h${ Math.min( 5, headingLevel + 1 ) }`;
	const blockProps = useBlockProps( {
		className: 'lwb-pros-cons',
		style: { '--lwb-accent': safeAccent },
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Summary settings', 'lineweb-blocks' ) }
					initialOpen
				>
					<ToggleControl
						label={ __( 'Show verdict', 'lineweb-blocks' ) }
						checked={ showVerdict }
						onChange={ ( value ) =>
							setAttributes( { showVerdict: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Best-for label', 'lineweb-blocks' ) }
						value={ bestForLabel }
						onChange={ ( value ) =>
							setAttributes( { bestForLabel: value } )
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
									: ACCENTS[ 0 ],
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<header className="lwb-pros-cons__header">
					<RichText
						tagName="p"
						className="lwb-pros-cons__eyebrow"
						value={ eyebrow }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { eyebrow: value } )
						}
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-pros-cons__heading"
						value={ heading }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-pros-cons__description"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</header>

				<div className="lwb-pros-cons__columns">
					<section className="lwb-pros-cons__list lwb-pros-cons__list--pros">
						<RichText
							tagName={ ListHeadingTag }
							value={ prosTitle }
							onChange={ ( value ) =>
								setAttributes( { prosTitle: value } )
							}
						/>
						<ItemEditor
							items={ pros }
							label={
								prosTitle ||
								__( 'Advantages', 'lineweb-blocks' )
							}
							onChange={ ( value ) =>
								setAttributes( { pros: value } )
							}
						/>
					</section>
					<section className="lwb-pros-cons__list lwb-pros-cons__list--cons">
						<RichText
							tagName={ ListHeadingTag }
							value={ consTitle }
							onChange={ ( value ) =>
								setAttributes( { consTitle: value } )
							}
						/>
						<ItemEditor
							items={ cons }
							label={
								consTitle ||
								__( 'Considerations', 'lineweb-blocks' )
							}
							onChange={ ( value ) =>
								setAttributes( { cons: value } )
							}
						/>
					</section>
				</div>

				{ showVerdict && (
					<aside className="lwb-pros-cons__verdict">
						<RichText
							tagName={ ListHeadingTag }
							value={ verdictTitle }
							onChange={ ( value ) =>
								setAttributes( { verdictTitle: value } )
							}
						/>
						<RichText
							tagName="p"
							value={ verdict }
							onChange={ ( value ) =>
								setAttributes( { verdict: value } )
							}
						/>
						<p className="lwb-pros-cons__best-for">
							<RichText
								tagName="strong"
								value={ bestForLabel }
								allowedFormats={ [] }
								onChange={ ( value ) =>
									setAttributes( { bestForLabel: value } )
								}
							/>
							<RichText
								tagName="span"
								value={ bestFor }
								onChange={ ( value ) =>
									setAttributes( { bestFor: value } )
								}
							/>
						</p>
					</aside>
				) }
			</section>
		</>
	);
}
