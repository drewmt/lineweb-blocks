import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, context, setAttributes } ) {
	const {
		title,
		description,
		category,
		format,
		updatedDate,
		url,
		linkLabel,
	} = attributes;
	const parentLevel =
		Number( context[ 'lineweb-resource/headingLevel' ] ) || 2;
	const HeadingTag = `h${ Math.min( 5, parentLevel + 1 ) }`;

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Resource details', 'lineweb-blocks' ) }
					initialOpen
				>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Category', 'lineweb-blocks' ) }
						value={ category }
						onChange={ ( value ) =>
							setAttributes( { category: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Format', 'lineweb-blocks' ) }
						value={ format }
						onChange={ ( value ) =>
							setAttributes( { format: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						type="date"
						label={ __( 'Updated date', 'lineweb-blocks' ) }
						value={ updatedDate }
						onChange={ ( value ) =>
							setAttributes( { updatedDate: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						type="url"
						label={ __( 'Resource URL', 'lineweb-blocks' ) }
						value={ url }
						onChange={ ( value ) =>
							setAttributes( { url: value } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __( 'Link label', 'lineweb-blocks' ) }
						value={ linkLabel }
						onChange={ ( value ) =>
							setAttributes( { linkLabel: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<article { ...useBlockProps( { className: 'lwb-resource-item' } ) }>
				<div className="lwb-resource-item__meta">
					<span>{ category }</span>
					<span>{ format }</span>
					{ updatedDate && <time>{ updatedDate }</time> }
				</div>
				<RichText
					tagName={ HeadingTag }
					className="lwb-resource-item__title"
					value={ title }
					onChange={ ( value ) => setAttributes( { title: value } ) }
				/>
				<RichText
					tagName="p"
					className="lwb-resource-item__description"
					value={ description }
					onChange={ ( value ) =>
						setAttributes( { description: value } )
					}
				/>
				<span className="lwb-resource-item__link">{ linkLabel }</span>
			</article>
		</>
	);
}
