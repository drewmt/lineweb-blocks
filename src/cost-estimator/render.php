<?php
/** Server-rendered cost estimator. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content, $block ) {
	$heading_level = min( 5, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$currency      = lineweb_blocks_text_attribute( $attributes['currencySymbol'] ?? '€', 8 );
	$position      = 'after' === ( $attributes['currencyPosition'] ?? 'before' ) ? 'after' : 'before';
	$minimum       = 0.0;
	$maximum       = 0.0;
	foreach ( $block->parsed_block['innerBlocks'] ?? array() as $inner_block ) {
		if ( 'lineweb/cost-item' !== ( $inner_block['blockName'] ?? '' ) ) {
			continue;
		}
		$item = $inner_block['attrs'] ?? array();
		if ( ! empty( $item['optional'] ) && empty( $item['enabled'] ) ) {
			continue;
		}
		$quantity  = (int) lineweb_blocks_number_attribute( $item['quantity'] ?? 1, 1, 1000, 1 );
		$item_min  = lineweb_blocks_number_attribute( $item['minCost'] ?? 0, 0, 100000000, 0 );
		$item_max  = lineweb_blocks_number_attribute( $item['maxCost'] ?? $item_min, $item_min, 100000000, $item_min );
		$minimum  += $item_min * $quantity;
		$maximum  += $item_max * $quantity;
	}
	$minimum_text = lineweb_blocks_format_price( $minimum, $currency, $position );
	$maximum_text = lineweb_blocks_format_price( $maximum, $currency, $position );
	$total_text   = $minimum === $maximum ? $minimum_text : $minimum_text . ' – ' . $maximum_text;
	$accent       = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#b5472c' );
	$wrapper      = get_block_wrapper_attributes( array( 'class' => 'lwb-cost', 'style' => '--lwb-accent:' . $accent . ';' ) );
	?>
<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-wp-interactive="linewebCostEstimator" data-lwb-currency="<?php echo esc_attr( $currency ); ?>" data-lwb-position="<?php echo esc_attr( $position ); ?>">
	<header class="lwb-cost__header">
		<?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-cost__eyebrow"><?php echo wp_kses_post( $attributes['eyebrow'] ); ?></p><?php endif; ?>
		<h<?php echo esc_attr( $heading_level ); ?> class="lwb-cost__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
		<?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-cost__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
	</header>
	<div class="lwb-cost__items"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
	<div class="lwb-cost__summary" aria-live="polite"><span><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['minimumLabel'] ?? __( 'Estimated total', 'lineweb-blocks' ), 80 ) ); ?></span><strong data-lwb-cost-total><?php echo esc_html( $total_text ); ?></strong><button type="button" data-wp-on--click="actions.reset"><?php esc_html_e( 'Reset optional items', 'lineweb-blocks' ); ?></button></div>
	<?php if ( ! empty( $attributes['disclaimer'] ) ) : ?><p class="lwb-cost__disclaimer"><?php echo wp_kses_post( $attributes['disclaimer'] ); ?></p><?php endif; ?>
	<?php $cta_url = esc_url( $attributes['ctaUrl'] ?? '' ); $cta_label = lineweb_blocks_text_attribute( $attributes['ctaLabel'] ?? '', 80 ); if ( $cta_url && $cta_label ) : ?><p class="lwb-cost__cta"><a href="<?php echo esc_url( $cta_url ); ?>"><?php echo esc_html( $cta_label ); ?></a></p><?php endif; ?>
</section>
	<?php
} )( $attributes, $content, $block );
