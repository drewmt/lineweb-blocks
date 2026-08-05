<?php
/** Cost estimator item. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;
( static function ( $attributes, $block ) {
	$optional = ! empty( $attributes['optional'] );
	$enabled  = ! $optional || ! empty( $attributes['enabled'] );
	$quantity = (int) lineweb_blocks_number_attribute( $attributes['quantity'] ?? 1, 1, 1000, 1 );
	$minimum  = lineweb_blocks_number_attribute( $attributes['minCost'] ?? 0, 0, 100000000, 0 );
	$maximum  = lineweb_blocks_number_attribute( $attributes['maxCost'] ?? $minimum, $minimum, 100000000, $minimum );
	$currency = lineweb_blocks_text_attribute( $block->context['lineweb-cost/currencySymbol'] ?? '', 8 );
	$position = 'after' === ( $block->context['lineweb-cost/currencyPosition'] ?? 'before' ) ? 'after' : 'before';
	$range    = $minimum === $maximum ? lineweb_blocks_format_price( $minimum, $currency, $position ) : lineweb_blocks_format_price( $minimum, $currency, $position ) . ' – ' . lineweb_blocks_format_price( $maximum, $currency, $position );
	?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'lwb-cost-item' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-lwb-cost-item data-minimum="<?php echo esc_attr( $minimum ); ?>" data-maximum="<?php echo esc_attr( $maximum ); ?>" data-quantity="<?php echo esc_attr( $quantity ); ?>" <?php echo $optional ? 'data-lwb-optional' : ''; ?>>
	<input type="checkbox" <?php checked( $enabled ); ?> <?php disabled( ! $optional ); ?> data-wp-on--change="actions.recalculate" aria-label="<?php echo esc_attr( lineweb_blocks_text_attribute( $attributes['label'] ?? __( 'Cost item', 'lineweb-blocks' ), 120 ) ); ?>">
	<div><strong><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['label'] ?? '', 120 ) ); ?></strong><?php if ( ! empty( $attributes['note'] ) ) : ?><p><?php echo wp_kses_post( $attributes['note'] ); ?></p><?php endif; ?></div>
	<span><?php echo $quantity > 1 ? esc_html( $quantity . ' × ' ) : ''; ?><?php echo esc_html( $range ); ?></span>
</div>
	<?php
} )( $attributes, $block );
