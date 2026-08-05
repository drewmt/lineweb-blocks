<?php
/**
 * Server-rendered evidence board wrapper.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content ) {
	$eyebrow       = $attributes['eyebrow'] ?? '';
	$heading       = $attributes['heading'] ?? '';
	$description   = $attributes['description'] ?? '';
	$heading_level = isset( $attributes['headingLevel'] ) ? (int) $attributes['headingLevel'] : 2;
	$heading_level = min( 5, max( 2, $heading_level ) );
	$heading_tag   = 'h' . $heading_level;
	$accent_color  = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#704264' );
	$wrapper_attributes = get_block_wrapper_attributes(
		array(
			'class' => 'lwb-evidence',
			'style' => '--lwb-accent:' . $accent_color . ';',
		)
	);
	?>

<section <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<div class="lwb-evidence__header">
		<div>
			<?php if ( '' !== trim( wp_strip_all_tags( $eyebrow ) ) ) : ?>
				<p class="lwb-evidence__eyebrow"><?php echo wp_kses_post( $eyebrow ); ?></p>
			<?php endif; ?>
			<<?php echo esc_attr( $heading_tag ); ?> class="lwb-evidence__heading"><?php echo wp_kses_post( $heading ); ?></<?php echo esc_attr( $heading_tag ); ?>>
		</div>

		<?php if ( '' !== trim( wp_strip_all_tags( $description ) ) ) : ?>
			<p class="lwb-evidence__description"><?php echo wp_kses_post( $description ); ?></p>
		<?php endif; ?>
	</div>

	<div class="lwb-evidence__items">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Rendered inner blocks. ?>
	</div>
</section>
	<?php
} )( $attributes, $content );
