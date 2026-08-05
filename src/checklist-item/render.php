<?php
/** Checklist item. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;
( static function ( $attributes ) { $label = lineweb_blocks_text_attribute( $attributes['label'] ?? __( 'Readiness item', 'lineweb-blocks' ), 160 ); ?>
<label <?php echo get_block_wrapper_attributes( array( 'class' => 'lwb-checklist-item' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-lwb-checklist-item><input type="checkbox" <?php checked( ! empty( $attributes['defaultChecked'] ) ); ?> data-wp-on--change="actions.update"><span><strong><?php echo esc_html( $label ); ?></strong><?php if ( ! empty( $attributes['required'] ) ) : ?><small><?php esc_html_e( 'Required', 'lineweb-blocks' ); ?></small><?php endif; ?><?php if ( ! empty( $attributes['description'] ) ) : ?><span><?php echo wp_kses_post( $attributes['description'] ); ?></span><?php endif; ?></span></label>
<?php } )( $attributes );
