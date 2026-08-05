import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
export default function Edit( { attributes, setAttributes } ) {
	const { label, description, required, defaultChecked } = attributes;
	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Checklist item', 'lineweb-blocks' ) }
					initialOpen
				>
					<ToggleControl
						label={ __( 'Required item', 'lineweb-blocks' ) }
						checked={ required }
						onChange={ ( value ) =>
							setAttributes( { required: value } )
						}
					/>
					<ToggleControl
						label={ __( 'Checked by default', 'lineweb-blocks' ) }
						checked={ defaultChecked }
						onChange={ ( value ) =>
							setAttributes( { defaultChecked: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( { className: 'lwb-checklist-item' } ) }>
				<input type="checkbox" checked={ defaultChecked } readOnly />
				<span>
					<RichText
						tagName="strong"
						value={ label }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { label: value } )
						}
					/>
					{ required && (
						<small>{ __( 'Required', 'lineweb-blocks' ) }</small>
					) }
					<RichText
						tagName="span"
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</span>
			</div>
		</>
	);
}
