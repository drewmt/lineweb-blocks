import {
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	Button,
	Notice,
	PanelBody,
	Placeholder,
	RangeControl,
	SelectControl,
	TextControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

import {
	clampComparisonPosition,
	comparisonRatio,
} from '../shared/before-after';

function imageAttributes( prefix, media ) {
	return {
		[ `${ prefix }Id` ]: Number( media?.id ) || 0,
		[ `${ prefix }Url` ]: media?.sizes?.large?.url || media?.url || '',
		[ `${ prefix }Alt` ]: media?.alt || '',
	};
}

function ImageControl( { label, id, url, onSelect, onRemove } ) {
	return (
		<div className="lwb-before-after__image-control">
			<strong>{ label }</strong>
			{ url && <img src={ url } alt="" /> }
			<MediaUploadCheck>
				<MediaUpload
					allowedTypes={ [ 'image' ] }
					value={ id || undefined }
					onSelect={ onSelect }
					render={ ( { open } ) => (
						<Button variant="secondary" onClick={ open }>
							{ url
								? __( 'Replace image', 'lineweb-blocks' )
								: __( 'Choose image', 'lineweb-blocks' ) }
						</Button>
					) }
				/>
			</MediaUploadCheck>
			{ url && (
				<Button variant="tertiary" isDestructive onClick={ onRemove }>
					{ __( 'Remove', 'lineweb-blocks' ) }
				</Button>
			) }
		</div>
	);
}

export default function Edit( { attributes, setAttributes } ) {
	const position = clampComparisonPosition( attributes.position );
	const ratio = comparisonRatio( attributes.aspectRatio );
	const hasBoth = Boolean( attributes.beforeUrl && attributes.afterUrl );
	const blockProps = useBlockProps( {
		className: 'lwb-before-after',
		style: {
			'--lwb-before-after-position': `${ position }%`,
			'--lwb-before-after-ratio':
				ratio === 'square' ? '1 / 1' : ratio.replace( '-', ' / ' ),
		},
	} );

	const removeImage = ( prefix ) =>
		setAttributes( {
			[ `${ prefix }Id` ]: 0,
			[ `${ prefix }Url` ]: '',
			[ `${ prefix }Alt` ]: '',
		} );

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Comparison images', 'lineweb-blocks' ) }
				>
					<ImageControl
						label={ __( 'Before image', 'lineweb-blocks' ) }
						id={ attributes.beforeId }
						url={ attributes.beforeUrl }
						onSelect={ ( media ) =>
							setAttributes( imageAttributes( 'before', media ) )
						}
						onRemove={ () => removeImage( 'before' ) }
					/>
					<ImageControl
						label={ __( 'After image', 'lineweb-blocks' ) }
						id={ attributes.afterId }
						url={ attributes.afterUrl }
						onSelect={ ( media ) =>
							setAttributes( imageAttributes( 'after', media ) )
						}
						onRemove={ () => removeImage( 'after' ) }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Presentation', 'lineweb-blocks' ) }>
					<RangeControl
						__next40pxDefaultSize
						label={ __(
							'Initial reveal position',
							'lineweb-blocks'
						) }
						min={ 10 }
						max={ 90 }
						value={ position }
						onChange={ ( value ) =>
							setAttributes( {
								position: clampComparisonPosition( value ),
							} )
						}
					/>
					<SelectControl
						__next40pxDefaultSize
						label={ __( 'Aspect ratio', 'lineweb-blocks' ) }
						value={ ratio }
						options={ [
							{ label: '16:9', value: '16-9' },
							{ label: '4:3', value: '4-3' },
							{
								label: __( 'Square', 'lineweb-blocks' ),
								value: 'square',
							},
						] }
						onChange={ ( aspectRatio ) =>
							setAttributes( { aspectRatio } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __(
							'Before image alternative text',
							'lineweb-blocks'
						) }
						value={ attributes.beforeAlt }
						onChange={ ( beforeAlt ) =>
							setAttributes( { beforeAlt } )
						}
					/>
					<TextControl
						__next40pxDefaultSize
						label={ __(
							'After image alternative text',
							'lineweb-blocks'
						) }
						value={ attributes.afterAlt }
						onChange={ ( afterAlt ) =>
							setAttributes( { afterAlt } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<figure { ...blockProps }>
				{ ! hasBoth && (
					<Placeholder
						icon="images-alt2"
						label={ __( 'Before & After Image', 'lineweb-blocks' ) }
						instructions={ __(
							'Choose two images to create the comparison.',
							'lineweb-blocks'
						) }
					>
						<Notice status="info" isDismissible={ false }>
							{ __(
								'Use images with matching dimensions for the clearest result.',
								'lineweb-blocks'
							) }
						</Notice>
					</Placeholder>
				) }
				{ hasBoth && (
					<div className="lwb-before-after__stage">
						<img
							className="lwb-before-after__image lwb-before-after__image--before"
							src={ attributes.beforeUrl }
							alt=""
						/>
						<div className="lwb-before-after__after-layer">
							<img
								className="lwb-before-after__image lwb-before-after__image--after"
								src={ attributes.afterUrl }
								alt=""
							/>
						</div>
						<RichText
							tagName="span"
							className="lwb-before-after__label lwb-before-after__label--before"
							value={ attributes.beforeLabel }
							allowedFormats={ [] }
							onChange={ ( beforeLabel ) =>
								setAttributes( { beforeLabel } )
							}
						/>
						<RichText
							tagName="span"
							className="lwb-before-after__label lwb-before-after__label--after"
							value={ attributes.afterLabel }
							allowedFormats={ [] }
							onChange={ ( afterLabel ) =>
								setAttributes( { afterLabel } )
							}
						/>
						<span
							className="lwb-before-after__handle"
							aria-hidden="true"
						>
							<span>↔</span>
						</span>
					</div>
				) }
				<RichText
					tagName="figcaption"
					className="lwb-before-after__caption"
					value={ attributes.caption }
					placeholder={ __(
						'Optional comparison caption',
						'lineweb-blocks'
					) }
					onChange={ ( caption ) => setAttributes( { caption } ) }
				/>
			</figure>
		</>
	);
}
