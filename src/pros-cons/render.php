<?php
/** Server-rendered pros and cons summary. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$normalize_items = static function ( $items ) {
		$normalized = array();
		foreach ( array_slice( is_array( $items ) ? $items : array(), 0, 10 ) as $item ) {
			$item = lineweb_blocks_text_attribute( $item, 180 );
			if ( '' !== $item ) {
				$normalized[] = $item;
			}
		}
		return $normalized;
	};
	$pros          = $normalize_items( $attributes['pros'] ?? array() );
	$cons          = $normalize_items( $attributes['cons'] ?? array() );
	$heading_level = min( 4, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$list_level    = min( 5, $heading_level + 1 );
	$accent        = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#b5472c' );
	$wrapper       = get_block_wrapper_attributes( array( 'class' => 'lwb-pros-cons', 'style' => '--lwb-accent:' . $accent . ';' ) );
	?>
<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<header class="lwb-pros-cons__header">
		<?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-pros-cons__eyebrow"><?php echo wp_kses_post( $attributes['eyebrow'] ); ?></p><?php endif; ?>
		<h<?php echo esc_attr( $heading_level ); ?> class="lwb-pros-cons__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
		<?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-pros-cons__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
	</header>
	<div class="lwb-pros-cons__columns">
		<section class="lwb-pros-cons__list lwb-pros-cons__list--pros"><h<?php echo esc_attr( $list_level ); ?>><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['prosTitle'] ?? __( 'Advantages', 'lineweb-blocks' ), 100 ) ); ?></h<?php echo esc_attr( $list_level ); ?>><ul><?php foreach ( $pros as $item ) : ?><li><?php echo esc_html( $item ); ?></li><?php endforeach; ?></ul></section>
		<section class="lwb-pros-cons__list lwb-pros-cons__list--cons"><h<?php echo esc_attr( $list_level ); ?>><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['consTitle'] ?? __( 'Considerations', 'lineweb-blocks' ), 100 ) ); ?></h<?php echo esc_attr( $list_level ); ?>><ul><?php foreach ( $cons as $item ) : ?><li><?php echo esc_html( $item ); ?></li><?php endforeach; ?></ul></section>
	</div>
	<?php if ( ! empty( $attributes['showVerdict'] ) ) : ?>
		<aside class="lwb-pros-cons__verdict"><h<?php echo esc_attr( $list_level ); ?>><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['verdictTitle'] ?? __( 'Practical verdict', 'lineweb-blocks' ), 100 ) ); ?></h<?php echo esc_attr( $list_level ); ?>><?php if ( ! empty( $attributes['verdict'] ) ) : ?><p><?php echo wp_kses_post( $attributes['verdict'] ); ?></p><?php endif; ?><?php if ( ! empty( $attributes['bestFor'] ) ) : ?><p class="lwb-pros-cons__best-for"><strong><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['bestForLabel'] ?? __( 'Best for', 'lineweb-blocks' ), 60 ) ); ?>:</strong> <span><?php echo wp_kses_post( $attributes['bestFor'] ); ?></span></p><?php endif; ?></aside>
	<?php endif; ?>
</section>
	<?php
} )( $attributes );
