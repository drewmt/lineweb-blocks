<?php
/** Checklist group. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;
( static function ( $attributes, $content, $block ) { $level = min( 5, max( 3, (int) ( $block->context['lineweb-checklist/headingLevel'] ?? 2 ) + 1 ) ); ?>
<section <?php echo get_block_wrapper_attributes( array( 'class' => 'lwb-checklist-group' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>><h<?php echo esc_attr( $level ); ?> class="lwb-checklist-group__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $level ); ?>><div class="lwb-checklist-group__items"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div></section>
<?php } )( $attributes, $content, $block );
