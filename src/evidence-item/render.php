<?php
/**
 * Server-rendered evidence card.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $block ) {
	$kicker               = $attributes['kicker'] ?? '';
	$value                = $attributes['value'] ?? '';
	$statement            = $attributes['statement'] ?? '';
	$source_label         = lineweb_blocks_text_attribute( $attributes['sourceLabel'] ?? '', 120 );
	$source_url           = esc_url( $attributes['sourceUrl'] ?? '' );
	$reviewed_date        = lineweb_blocks_date_attribute( $attributes['reviewedDate'] ?? '' );
	$parent_heading_level = isset( $block->context['lineweb-evidence/headingLevel'] ) ? (int) $block->context['lineweb-evidence/headingLevel'] : 2;
	$parent_heading_level = min( 5, max( 2, $parent_heading_level ) );
	$item_heading_tag     = 'h' . ( $parent_heading_level + 1 );
	$wrapper_attributes   = get_block_wrapper_attributes( array( 'class' => 'lwb-evidence-card' ) );
	?>

<article <?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>>
	<?php if ( '' !== trim( wp_strip_all_tags( $value ) ) ) : ?>
		<p class="lwb-evidence-card__value"><?php echo wp_kses_post( $value ); ?></p>
	<?php endif; ?>

	<<?php echo esc_attr( $item_heading_tag ); ?> class="lwb-evidence-card__kicker"><?php echo wp_kses_post( $kicker ); ?></<?php echo esc_attr( $item_heading_tag ); ?>>

	<?php if ( '' !== trim( wp_strip_all_tags( $statement ) ) ) : ?>
		<p class="lwb-evidence-card__statement"><?php echo wp_kses_post( $statement ); ?></p>
	<?php endif; ?>

	<?php if ( '' !== $source_label || '' !== $reviewed_date ) : ?>
		<footer class="lwb-evidence-card__source">
			<?php if ( '' !== $source_label ) : ?>
				<span>
					<?php esc_html_e( 'Source:', 'lineweb-blocks' ); ?>
					<?php if ( '' !== $source_url ) : ?>
						<a href="<?php echo esc_url( $source_url ); ?>"><?php echo esc_html( $source_label ); ?></a>
					<?php else : ?>
						<?php echo esc_html( $source_label ); ?>
					<?php endif; ?>
				</span>
			<?php endif; ?>

			<?php if ( '' !== $reviewed_date ) : ?>
				<span>
					<?php esc_html_e( 'Reviewed:', 'lineweb-blocks' ); ?>
					<time datetime="<?php echo esc_attr( $reviewed_date ); ?>"><?php echo esc_html( wp_date( get_option( 'date_format' ), strtotime( $reviewed_date ) ) ); ?></time>
				</span>
			<?php endif; ?>
		</footer>
	<?php endif; ?>
</article>
	<?php
} )( $attributes, $block );
