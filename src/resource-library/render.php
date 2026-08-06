<?php
/** Server-rendered resource library. @package Lineweb_Blocks */
defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content, $block ) {
	$categories         = array();
	$resource_item_type = WP_Block_Type_Registry::get_instance()->get_registered( 'lineweb/resource-item' );
	foreach ( $block->parsed_block['innerBlocks'] ?? array() as $resource ) {
		if ( 'lineweb/resource-item' !== ( $resource['blockName'] ?? '' ) ) {
			continue;
		}
		$resource_attributes = $resource_item_type
			? $resource_item_type->prepare_attributes_for_render( $resource['attrs'] ?? array() )
			: ( $resource['attrs'] ?? array() );
		$category            = lineweb_blocks_text_attribute( $resource_attributes['category'] ?? '', 60 );
		if ( '' !== $category ) {
			$categories[] = $category;
		}
	}
	$categories     = array_values( array_unique( $categories ) );
	natcasesort( $categories );
	$categories     = array_values( $categories );
	$total          = count(
		array_filter(
			$block->parsed_block['innerBlocks'] ?? array(),
			static fn( $resource ) => 'lineweb/resource-item' === ( $resource['blockName'] ?? '' )
		)
	);
	$heading_level  = min( 4, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$accent         = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#704264' );
	$search_label   = lineweb_blocks_text_attribute( $attributes['searchLabel'] ?? __( 'Search resources', 'lineweb-blocks' ), 100 );
	$all_label      = lineweb_blocks_text_attribute( $attributes['allLabel'] ?? __( 'All resources', 'lineweb-blocks' ), 100 );
	$empty_label    = lineweb_blocks_text_attribute( $attributes['emptyLabel'] ?? __( 'No resources match these filters.', 'lineweb-blocks' ), 160 );
	/* translators: 1: visible resources, 2: total resources. */
	$count_template = __( '%1$d of %2$d resources shown', 'lineweb-blocks' );
	$wrapper        = get_block_wrapper_attributes( array( 'class' => 'lwb-resource-library', 'style' => '--lwb-accent:' . $accent . ';' ) );
	?>
<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-wp-interactive="linewebResourceLibrary" data-lwb-active-category="" data-lwb-count-template="<?php echo esc_attr( $count_template ); ?>">
	<header class="lwb-resource-library__header">
		<?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-resource-library__eyebrow"><?php echo wp_kses_post( $attributes['eyebrow'] ); ?></p><?php endif; ?>
		<h<?php echo esc_attr( $heading_level ); ?> class="lwb-resource-library__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
		<?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-resource-library__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
	</header>
	<div class="lwb-resource-library__controls">
		<?php if ( ! empty( $attributes['showSearch'] ) ) : ?><label class="lwb-resource-library__search"><span><?php echo esc_html( $search_label ); ?></span><input type="search" autocomplete="off" data-wp-on--input="actions.search" /></label><?php endif; ?>
		<div class="lwb-resource-library__filters" aria-label="<?php esc_attr_e( 'Resource categories', 'lineweb-blocks' ); ?>">
			<button type="button" class="is-active" aria-pressed="true" data-lwb-resource-category="" data-wp-on--click="actions.filter"><?php echo esc_html( $all_label ); ?></button>
			<?php foreach ( $categories as $category ) : ?><button type="button" aria-pressed="false" data-lwb-resource-category="<?php echo esc_attr( $category ); ?>" data-wp-on--click="actions.filter"><?php echo esc_html( $category ); ?></button><?php endforeach; ?>
		</div>
		<p class="lwb-resource-library__status" aria-live="polite" data-lwb-resource-status><?php echo esc_html( sprintf( $count_template, $total, $total ) ); ?></p>
	</div>
	<div class="lwb-resource-library__grid"><?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?></div>
	<p class="lwb-resource-library__empty" data-lwb-resource-empty hidden><?php echo esc_html( $empty_label ); ?></p>
</section>
	<?php
} )( $attributes, $content, $block );
