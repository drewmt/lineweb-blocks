import {
	InspectorControls,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import { PanelBody, TextControl, ToggleControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';
import { formatPrice } from '../shared/format-price';

export default function Edit( { attributes, context, setAttributes } ) {
	const { label, note, optional, enabled, quantity, minCost, maxCost } =
		attributes;
	const currency = context[ 'lineweb-cost/currencySymbol' ] || '';
	const position = context[ 'lineweb-cost/currencyPosition' ] || 'before';
	const range =
		Number( minCost ) === Number( maxCost )
			? formatPrice( minCost, currency, position )
			: `${ formatPrice( minCost, currency, position ) } – ${ formatPrice(
					maxCost,
					currency,
					position
			  ) }`;
	const setNumber = ( key, value ) =>
		setAttributes( {
			[ key ]: Math.min(
				100000000,
				Math.max( key === 'quantity' ? 1 : 0, Number( value ) || 0 )
			),
		} );
	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Cost item', 'lineweb-blocks' ) }
					initialOpen
				>
					<ToggleControl
						label={ __( 'Optional item', 'lineweb-blocks' ) }
						checked={ optional }
						onChange={ ( value ) =>
							setAttributes( {
								optional: value,
								enabled: value ? enabled : true,
							} )
						}
					/>
					{ optional && (
						<ToggleControl
							label={ __(
								'Selected by default',
								'lineweb-blocks'
							) }
							checked={ enabled }
							onChange={ ( value ) =>
								setAttributes( { enabled: value } )
							}
						/>
					) }
					<TextControl
						__next40pxDefaultSize
						type="number"
						label={ __( 'Quantity', 'lineweb-blocks' ) }
						value={ String( quantity ) }
						onChange={ ( value ) => setNumber( 'quantity', value ) }
					/>
					<TextControl
						__next40pxDefaultSize
						type="number"
						label={ __( 'Minimum cost', 'lineweb-blocks' ) }
						value={ String( minCost ) }
						onChange={ ( value ) => setNumber( 'minCost', value ) }
					/>
					<TextControl
						__next40pxDefaultSize
						type="number"
						label={ __( 'Maximum cost', 'lineweb-blocks' ) }
						value={ String( maxCost ) }
						onChange={ ( value ) => setNumber( 'maxCost', value ) }
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps( { className: 'lwb-cost-item' } ) }>
				<input
					type="checkbox"
					checked={ ! optional || enabled }
					disabled={ ! optional }
					readOnly
				/>
				<div>
					<RichText
						tagName="strong"
						value={ label }
						allowedFormats={ [] }
						onChange={ ( value ) =>
							setAttributes( { label: value } )
						}
					/>
					<RichText
						tagName="p"
						value={ note }
						onChange={ ( value ) =>
							setAttributes( { note: value } )
						}
					/>
				</div>
				<span>
					{ quantity > 1 ? `${ quantity } × ` : '' }
					{ range }
				</span>
			</div>
		</>
	);
}
