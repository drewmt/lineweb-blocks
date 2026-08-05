<?php
/** Server-rendered readiness checklist. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content, $block ) {
	$items = array();
	foreach ( $block->parsed_block['innerBlocks'] ?? array() as $group ) {
		foreach ( $group['innerBlocks'] ?? array() as $item ) {
			if ( 'lineweb/checklist-item' === ( $item['blockName'] ?? '' ) ) {
				$items[] = $item['attrs'] ?? array();
			}
		}
	}
	$total     = count( $items );
	$completed = count( array_filter( $items, static fn( $item ) => ! empty( $item['defaultChecked'] ) ) );
	$percent   = $total > 0 ? (int) round( ( $completed / $total ) * 100 ) : 0;
	$level     = min( 4, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$accent    = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#23613f' );
	$wrapper   = get_block_wrapper_attributes( array( 'class' => 'lwb-checklist', 'style' => '--lwb-accent:' . $accent . ';' ) );
	?>
<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-wp-interactive="linewebReadinessChecklist" data-lwb-count-template="<?php echo esc_attr( __( '%1$d of %2$d items complete', 'lineweb-blocks' ) ); ?>">
	<header><?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-checklist__eyebrow"><?php echo wp_kses_post( $attributes['eyebrow'] ); ?></p><?php endif; ?><h<?php echo esc_attr( $level ); ?> class="lwb-checklist__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $level ); ?>><?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-checklist__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?></header>
	<div class="lwb-checklist__progress" aria-live="polite"><div><span><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['progressLabel'] ?? __( 'Readiness progress', 'lineweb-blocks' ), 80 ) ); ?></span><strong data-lwb-checklist-percent><?php echo esc_html( $percent . '%' ); ?></strong></div><progress data-lwb-checklist-progress max="<?php echo esc_attr( max( $total, 1 ) ); ?>" value="<?php echo esc_attr( $completed ); ?>"></progress><p data-lwb-checklist-count><?php echo esc_html( sprintf( /* translators: 1: completed items, 2: total items. */ __( '%1$d of %2$d items complete', 'lineweb-blocks' ), $completed, $total ) ); ?></p></div>
	<div class="lwb-checklist__groups"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
	<button type="button" class="lwb-checklist__reset" data-wp-on--click="actions.reset"><?php esc_html_e( 'Reset checklist', 'lineweb-blocks' ); ?></button>
	<p class="lwb-checklist__complete" data-lwb-checklist-complete <?php echo 100 === $percent ? '' : 'hidden'; ?>><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['completeMessage'] ?? __( 'All checklist items are complete.', 'lineweb-blocks' ), 160 ) ); ?></p>
</section>
	<?php
} )( $attributes, $content, $block );
