<?php
/** Server-rendered process timeline. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$items = lineweb_blocks_normalize_timeline_items( $attributes['items'] ?? array() );
	if ( empty( $items ) ) {
		return;
	}

	$heading_level = min( 4, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$item_level    = min( 5, $heading_level + 1 );
	$accent        = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#26547c' );
	$wrapper       = get_block_wrapper_attributes(
		array(
			'class' => 'lwb-process-timeline',
			'style' => '--lwb-timeline-accent:' . $accent . ';',
		)
	);
	$status_labels = array(
		'complete' => __( 'Complete', 'lineweb-blocks' ),
		'current'  => __( 'Current', 'lineweb-blocks' ),
		'upcoming' => __( 'Upcoming', 'lineweb-blocks' ),
	);
	?>
	<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
		<header class="lwb-process-timeline__header">
			<?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-process-timeline__eyebrow"><?php echo esc_html( lineweb_blocks_text_attribute( $attributes['eyebrow'], 80 ) ); ?></p><?php endif; ?>
			<h<?php echo esc_attr( $heading_level ); ?> class="lwb-process-timeline__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
			<?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-process-timeline__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
		</header>
		<ol class="lwb-process-timeline__items">
			<?php foreach ( $items as $index => $item ) : ?>
				<li class="lwb-process-timeline__item is-<?php echo esc_attr( $item['status'] ); ?>">
					<span class="lwb-process-timeline__marker" aria-hidden="true"><?php echo esc_html( (string) ( $index + 1 ) ); ?></span>
					<article class="lwb-process-timeline__card">
						<div class="lwb-process-timeline__meta-row">
							<?php if ( '' !== $item['meta'] ) : ?><p class="lwb-process-timeline__meta"><?php echo esc_html( $item['meta'] ); ?></p><?php endif; ?>
							<?php if ( ! empty( $attributes['showStatus'] ) ) : ?><span class="lwb-process-timeline__status"><?php echo esc_html( $status_labels[ $item['status'] ] ); ?></span><?php endif; ?>
						</div>
						<h<?php echo esc_attr( $item_level ); ?>><?php echo esc_html( $item['title'] ); ?></h<?php echo esc_attr( $item_level ); ?>>
						<?php if ( '' !== $item['description'] ) : ?><p class="lwb-process-timeline__item-description"><?php echo esc_html( $item['description'] ); ?></p><?php endif; ?>
						<?php if ( '' !== $item['linkLabel'] && '' !== $item['linkUrl'] ) : ?><a class="lwb-process-timeline__link" href="<?php echo esc_url( $item['linkUrl'] ); ?>"><?php echo esc_html( $item['linkLabel'] ); ?><span aria-hidden="true"> →</span></a><?php endif; ?>
					</article>
				</li>
			<?php endforeach; ?>
		</ol>
	</section>
	<?php
} )( $attributes );
