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
	TextareaControl,
	ToggleControl,
} from '@wordpress/components';
import { __, sprintf } from '@wordpress/i18n';

import {
	createTimelineItem,
	moveTimelineItem,
	normalizeTimelineItems,
} from '../shared/timeline';

const ACCENTS = [ '#b5472c', '#26547c', '#23613f', '#704264' ];

function statusOptions() {
	return [
		{ label: __( 'Complete', 'lineweb-blocks' ), value: 'complete' },
		{ label: __( 'Current', 'lineweb-blocks' ), value: 'current' },
		{ label: __( 'Upcoming', 'lineweb-blocks' ), value: 'upcoming' },
	];
}

function statusLabel( status ) {
	return statusOptions().find( ( option ) => option.value === status )?.label;
}

export default function Edit( { attributes, setAttributes } ) {
	const items = normalizeTimelineItems( attributes.items );
	const safeAccent = ACCENTS.includes( attributes.accentColor )
		? attributes.accentColor
		: ACCENTS[ 1 ];
	const HeadingTag = `h${ attributes.headingLevel }`;
	const ItemHeadingTag = `h${ Math.min( 5, attributes.headingLevel + 1 ) }`;
	const blockProps = useBlockProps( {
		className: 'lwb-process-timeline',
		style: { '--lwb-timeline-accent': safeAccent },
	} );

	const updateItem = ( index, key, value ) => {
		const next = items.map( ( item, itemIndex ) =>
			itemIndex === index ? { ...item, [ key ]: value } : item
		);
		setAttributes( { items: next } );
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Timeline settings', 'lineweb-blocks' ) }
				>
					<ToggleControl
						label={ __( 'Show status labels', 'lineweb-blocks' ) }
						checked={ attributes.showStatus }
						onChange={ ( showStatus ) =>
							setAttributes( { showStatus } )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Heading level', 'lineweb-blocks' ) }
						value={ String( attributes.headingLevel ) }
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
									: ACCENTS[ 1 ],
							} )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<section { ...blockProps }>
				<header className="lwb-process-timeline__header">
					<RichText
						tagName="p"
						className="lwb-process-timeline__eyebrow"
						value={ attributes.eyebrow }
						allowedFormats={ [] }
						onChange={ ( eyebrow ) => setAttributes( { eyebrow } ) }
					/>
					<RichText
						tagName={ HeadingTag }
						className="lwb-process-timeline__heading"
						value={ attributes.heading }
						onChange={ ( heading ) => setAttributes( { heading } ) }
					/>
					<RichText
						tagName="p"
						className="lwb-process-timeline__description"
						value={ attributes.description }
						onChange={ ( description ) =>
							setAttributes( { description } )
						}
					/>
				</header>

				<ol className="lwb-process-timeline__items">
					{ items.map( ( item, index ) => (
						<li
							className={ `lwb-process-timeline__item is-${ item.status }` }
							key={ `timeline-${ index }` }
						>
							<span
								className="lwb-process-timeline__marker"
								aria-hidden="true"
							>
								{ index + 1 }
							</span>
							<article className="lwb-process-timeline__card">
								<div className="lwb-process-timeline__meta-row">
									<TextControl
										__next40pxDefaultSize
										label={ sprintf(
											/* translators: %d: timeline item number. */
											__(
												'Item %d label',
												'lineweb-blocks'
											),
											index + 1
										) }
										hideLabelFromVision
										value={ item.meta }
										onChange={ ( value ) =>
											updateItem( index, 'meta', value )
										}
									/>
									{ attributes.showStatus && (
										<span className="lwb-process-timeline__status">
											{ statusLabel( item.status ) }
										</span>
									) }
								</div>
								<RichText
									tagName={ ItemHeadingTag }
									value={ item.title }
									onChange={ ( value ) =>
										updateItem( index, 'title', value )
									}
								/>
								<TextareaControl
									__nextHasNoMarginBottom
									label={ __(
										'Description',
										'lineweb-blocks'
									) }
									hideLabelFromVision
									value={ item.description }
									onChange={ ( value ) =>
										updateItem(
											index,
											'description',
											value
										)
									}
								/>
								<div className="lwb-process-timeline__editor-details">
									<SelectControl
										__next40pxDefaultSize
										label={ __(
											'Status',
											'lineweb-blocks'
										) }
										value={ item.status }
										options={ statusOptions() }
										onChange={ ( value ) =>
											updateItem( index, 'status', value )
										}
									/>
									<TextControl
										__next40pxDefaultSize
										label={ __(
											'Link label',
											'lineweb-blocks'
										) }
										value={ item.linkLabel }
										onChange={ ( value ) =>
											updateItem(
												index,
												'linkLabel',
												value
											)
										}
									/>
									<TextControl
										__next40pxDefaultSize
										label={ __(
											'Link URL',
											'lineweb-blocks'
										) }
										type="url"
										value={ item.linkUrl }
										onChange={ ( value ) =>
											updateItem(
												index,
												'linkUrl',
												value
											)
										}
									/>
								</div>
								<div className="lwb-process-timeline__item-actions">
									<Button
										variant="tertiary"
										disabled={ index === 0 }
										onClick={ () =>
											setAttributes( {
												items: moveTimelineItem(
													items,
													index,
													index - 1
												),
											} )
										}
									>
										{ __( 'Up', 'lineweb-blocks' ) }
									</Button>
									<Button
										variant="tertiary"
										disabled={ index === items.length - 1 }
										onClick={ () =>
											setAttributes( {
												items: moveTimelineItem(
													items,
													index,
													index + 1
												),
											} )
										}
									>
										{ __( 'Down', 'lineweb-blocks' ) }
									</Button>
									<Button
										variant="tertiary"
										isDestructive
										disabled={ items.length <= 1 }
										onClick={ () =>
											setAttributes( {
												items: items.filter(
													( _, itemIndex ) =>
														itemIndex !== index
												),
											} )
										}
									>
										{ __( 'Remove', 'lineweb-blocks' ) }
									</Button>
								</div>
							</article>
						</li>
					) ) }
				</ol>
				<Button
					variant="secondary"
					disabled={ items.length >= 12 }
					onClick={ () =>
						setAttributes( {
							items: [
								...items,
								createTimelineItem( items.length, {
									step: __( 'Step', 'lineweb-blocks' ),
									title: __(
										'New milestone',
										'lineweb-blocks'
									),
									description: __(
										'Explain what happens at this point and what the reader should expect.',
										'lineweb-blocks'
									),
								} ),
							],
						} )
					}
				>
					{ __( 'Add timeline item', 'lineweb-blocks' ) }
				</Button>
			</section>
		</>
	);
}
