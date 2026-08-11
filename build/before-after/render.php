<?php
/** Server-rendered before and after image comparison. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$before_url = esc_url_raw( $attributes['beforeUrl'] ?? '' );
	$after_url  = esc_url_raw( $attributes['afterUrl'] ?? '' );
	if ( '' === $before_url || '' === $after_url ) {
		return;
	}

	$position = (int) lineweb_blocks_number_attribute( $attributes['position'] ?? 50, 10, 90, 50 );
	$ratio    = in_array( $attributes['aspectRatio'] ?? '', array( '16-9', '4-3', 'square' ), true ) ? $attributes['aspectRatio'] : '16-9';
	$ratio_css = 'square' === $ratio ? '1 / 1' : str_replace( '-', ' / ', $ratio );
	$before_label = lineweb_blocks_text_attribute( $attributes['beforeLabel'] ?? __( 'Before', 'lineweb-blocks' ), 40 );
	$after_label  = lineweb_blocks_text_attribute( $attributes['afterLabel'] ?? __( 'After', 'lineweb-blocks' ), 40 );
	$caption      = lineweb_blocks_text_attribute( $attributes['caption'] ?? '', 240 );
	$caption_id   = wp_unique_id( 'lwb-before-after-caption-' );
	$value_text   = sprintf(
		/* translators: %d: percentage of the after image currently revealed. */
		__( '%d%% after image revealed', 'lineweb-blocks' ),
		$position
	);
	$wrapper      = get_block_wrapper_attributes(
		array(
			'class' => 'lwb-before-after',
			'style' => '--lwb-before-after-position:' . $position . '%;--lwb-before-after-ratio:' . $ratio_css . ';',
		)
	);

	$render_image = static function ( $id, $url, $alt, $class ) {
		$id  = absint( $id );
		$alt = lineweb_blocks_text_attribute( $alt, 240 );
		if ( $id > 0 && wp_get_attachment_url( $id ) ) {
			echo wp_get_attachment_image( $id, 'large', false, array( 'class' => $class, 'alt' => $alt, 'loading' => 'lazy', 'decoding' => 'async' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
			return;
		}
		printf( '<img class="%1$s" src="%2$s" alt="%3$s" loading="lazy" decoding="async">', esc_attr( $class ), esc_url( $url ), esc_attr( $alt ) );
	};
	?>
	<figure <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-lwb-before-after data-lwb-value-template="<?php esc_attr_e( '{value}% after image revealed', 'lineweb-blocks' ); ?>">
		<div class="lwb-before-after__stage">
			<?php $render_image( $attributes['beforeId'] ?? 0, $before_url, $attributes['beforeAlt'] ?? '', 'lwb-before-after__image lwb-before-after__image--before' ); ?>
			<div class="lwb-before-after__after-layer"><?php $render_image( $attributes['afterId'] ?? 0, $after_url, $attributes['afterAlt'] ?? '', 'lwb-before-after__image lwb-before-after__image--after' ); ?></div>
			<?php if ( '' !== $before_label ) : ?><span class="lwb-before-after__label lwb-before-after__label--before"><?php echo esc_html( $before_label ); ?></span><?php endif; ?>
			<?php if ( '' !== $after_label ) : ?><span class="lwb-before-after__label lwb-before-after__label--after"><?php echo esc_html( $after_label ); ?></span><?php endif; ?>
			<input class="lwb-before-after__range" type="range" min="10" max="90" value="<?php echo esc_attr( $position ); ?>" aria-label="<?php esc_attr_e( 'Reveal before and after comparison', 'lineweb-blocks' ); ?>" aria-valuetext="<?php echo esc_attr( $value_text ); ?>"<?php echo '' !== $caption ? ' aria-describedby="' . esc_attr( $caption_id ) . '"' : ''; ?>>
			<span class="lwb-before-after__handle" aria-hidden="true"><span>↔</span></span>
		</div>
		<?php if ( '' !== $caption ) : ?><figcaption id="<?php echo esc_attr( $caption_id ); ?>" class="lwb-before-after__caption"><?php echo esc_html( $caption ); ?></figcaption><?php endif; ?>
	</figure>
	<?php
} )( $attributes );
