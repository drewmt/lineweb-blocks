import {
	InnerBlocks,
	RichText,
	useBlockProps,
	useInnerBlocksProps,
} from '@wordpress/block-editor';
import { __ } from '@wordpress/i18n';
export default function Edit( { attributes, context, setAttributes } ) {
	const level = Math.min(
		5,
		( Number( context[ 'lineweb-checklist/headingLevel' ] ) || 2 ) + 1
	);
	const HeadingTag = `h${ level }`;
	const inner = useInnerBlocksProps(
		{ className: 'lwb-checklist-group__items' },
		{
			allowedBlocks: [ 'lineweb/checklist-item' ],
			renderAppender: InnerBlocks.ButtonBlockAppender,
			template: [
				[
					'lineweb/checklist-item',
					{ label: __( 'New readiness item', 'lineweb-blocks' ) },
				],
			],
		}
	);
	return (
		<section { ...useBlockProps( { className: 'lwb-checklist-group' } ) }>
			<RichText
				tagName={ HeadingTag }
				className="lwb-checklist-group__heading"
				value={ attributes.heading }
				onChange={ ( value ) => setAttributes( { heading: value } ) }
			/>
			<div { ...inner } />
		</section>
	);
}
