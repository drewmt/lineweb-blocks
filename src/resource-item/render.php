<?php
/** Resource item. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $block ) {
	$title         = wp_strip_all_tags( $attributes['title'] ?? '' );
	$description   = wp_strip_all_tags( $attributes['description'] ?? '' );
	$category      = lineweb_blocks_text_attribute( $attributes['category'] ?? '', 60 );
	$format        = lineweb_blocks_text_attribute( $attributes['format'] ?? '', 40 );
	$date          = lineweb_blocks_date_attribute( $attributes['updatedDate'] ?? '' );
	$date_object   = '' !== $date ? DateTimeImmutable::createFromFormat( '!Y-m-d', $date, wp_timezone() ) : false;
	$url           = $attributes['url'] ?? '';
	$link_label    = lineweb_blocks_text_attribute( $attributes['linkLabel'] ?? __( 'Open resource', 'lineweb-blocks' ), 100 );
	$parent_level  = (int) ( $block->context['lineweb-resource/headingLevel'] ?? 2 );
	$heading_level = min( 5, max( 3, $parent_level + 1 ) );
	$search_text   = implode( ' ', array( $title, $description, $category, $format ) );
	?>
<article <?php echo get_block_wrapper_attributes( array( 'class' => 'lwb-resource-item' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-lwb-resource-item data-lwb-resource-category="<?php echo esc_attr( $category ); ?>" data-lwb-resource-search="<?php echo esc_attr( $search_text ); ?>">
	<?php if ( '' !== $category || '' !== $format || $date_object ) : ?><div class="lwb-resource-item__meta"><?php if ( '' !== $category ) : ?><span><?php echo esc_html( $category ); ?></span><?php endif; ?><?php if ( '' !== $format ) : ?><span><?php echo esc_html( $format ); ?></span><?php endif; ?><?php if ( $date_object ) : ?><time datetime="<?php echo esc_attr( $date ); ?>"><?php echo esc_html( wp_date( get_option( 'date_format' ), $date_object->getTimestamp(), wp_timezone() ) ); ?></time><?php endif; ?></div><?php endif; ?>
	<h<?php echo esc_attr( $heading_level ); ?> class="lwb-resource-item__title"><?php echo wp_kses_post( $attributes['title'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
	<?php if ( '' !== trim( $description ) ) : ?><p class="lwb-resource-item__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
	<?php if ( '' !== $url && '' !== $link_label ) : ?><a class="lwb-resource-item__link" href="<?php echo esc_url( $url ); ?>"><?php echo esc_html( $link_label ); ?><span aria-hidden="true">&nbsp;→</span></a><?php endif; ?>
</article>
	<?php
} )( $attributes, $block );
