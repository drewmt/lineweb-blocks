import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { Notice, PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import { evidenceWarnings } from '../shared/evidence';

export default function Edit( { attributes, context, setAttributes } ) {
	const { kicker, value, statement, sourceLabel, sourceUrl, reviewedDate } =
		attributes;
	const parentHeadingLevel = Math.min(
		5,
		Math.max( 2, Number( context[ 'lineweb-evidence/headingLevel' ] ) || 2 )
	);
	const ItemHeading = `h${ parentHeadingLevel + 1 }`;
	const blockProps = useBlockProps( { className: 'lwb-evidence-card' } );
	const warnings = evidenceWarnings( attributes );
	const warningLabels = {
		missingSourceLabel: __( 'Add a clear source label.', 'lineweb-blocks' ),
		missingSourceUrl: __( 'Add the source URL.', 'lineweb-blocks' ),
		invalidSourceUrl: __(
			'Use a valid HTTP or HTTPS source URL.',
			'lineweb-blocks'
		),
		missingReviewedDate: __(
			'Add the date this evidence was reviewed.',
			'lineweb-blocks'
		),
		invalidReviewedDate: __(
			'Use a valid reviewed date.',
			'lineweb-blocks'
		),
		staleReviewedDate: __(
			'This evidence was reviewed more than one year ago.',
			'lineweb-blocks'
		),
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Evidence source', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Source label', 'lineweb-blocks' ) }
						value={ sourceLabel }
						onChange={ ( nextValue ) =>
							setAttributes( { sourceLabel: nextValue } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						type="url"
						label={ __( 'Source URL', 'lineweb-blocks' ) }
						value={ sourceUrl }
						onChange={ ( nextValue ) =>
							setAttributes( { sourceUrl: nextValue } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						type="date"
						label={ __( 'Reviewed date', 'lineweb-blocks' ) }
						value={ reviewedDate }
						onChange={ ( nextValue ) =>
							setAttributes( { reviewedDate: nextValue } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div>
				{ warnings.length > 0 && (
					<Notice status="warning" isDismissible={ false }>
						<strong>
							{ __(
								'Evidence review needed:',
								'lineweb-blocks'
							) }
						</strong>{ ' ' }
						{ warnings
							.map( ( warning ) => warningLabels[ warning ] )
							.join( ' ' ) }
					</Notice>
				) }
				<article { ...blockProps }>
					<RichText
						tagName="p"
						className="lwb-evidence-card__value"
						value={ value }
						allowedFormats={ [] }
						onChange={ ( nextValue ) =>
							setAttributes( { value: nextValue } )
						}
					/>
					<RichText
						tagName={ ItemHeading }
						className="lwb-evidence-card__kicker"
						value={ kicker }
						allowedFormats={ [] }
						onChange={ ( nextValue ) =>
							setAttributes( { kicker: nextValue } )
						}
					/>
					<RichText
						tagName="p"
						className="lwb-evidence-card__statement"
						value={ statement }
						onChange={ ( nextValue ) =>
							setAttributes( { statement: nextValue } )
						}
					/>
					{ ( sourceLabel || reviewedDate ) && (
						<footer className="lwb-evidence-card__source">
							{ sourceLabel && <span>{ sourceLabel }</span> }
							{ reviewedDate && <time>{ reviewedDate }</time> }
						</footer>
					) }
				</article>
			</div>
		</>
	);
}
