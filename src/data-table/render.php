<?php
/**
 * Server-rendered searchable data table.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$raw_columns = isset( $attributes['columns'] ) && is_array( $attributes['columns'] ) ? array_slice( $attributes['columns'], 0, 8 ) : array();
	$columns     = array_map(
		static fn( $column ) => lineweb_blocks_text_attribute( $column, 120 ),
		$raw_columns
	);

	while ( count( $columns ) < 2 ) {
		$columns[] = sprintf(
			/* translators: %d: table column number. */
			__( 'Column %d', 'lineweb-blocks' ),
			count( $columns ) + 1
		);
	}

	$rows = array();
	foreach ( array_slice( is_array( $attributes['rows'] ?? null ) ? $attributes['rows'] : array(), 0, 100 ) as $raw_row ) {
		if ( ! is_array( $raw_row ) ) {
			continue;
		}
		$row = array();
		for ( $index = 0; $index < count( $columns ); $index++ ) {
			$row[] = lineweb_blocks_text_attribute( $raw_row[ $index ] ?? '', 240 );
		}
		$rows[] = $row;
	}

	$heading_level = min( 5, max( 2, (int) ( $attributes['headingLevel'] ?? 2 ) ) );
	$accent        = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#26547c' );
	$mobile_mode   = 'scroll' === ( $attributes['mobileMode'] ?? 'cards' ) ? 'scroll' : 'cards';
	$sticky_header = ! empty( $attributes['stickyHeader'] );
	$caption       = lineweb_blocks_text_attribute( $attributes['caption'] ?? __( 'Data table', 'lineweb-blocks' ), 160 );
	$search_label  = lineweb_blocks_text_attribute( $attributes['searchLabel'] ?? __( 'Search this table', 'lineweb-blocks' ), 100 );
	$empty_label   = lineweb_blocks_text_attribute( $attributes['noResultsLabel'] ?? __( 'No rows match your search.', 'lineweb-blocks' ), 160 );
	/* translators: 1: visible rows, 2: total rows. */
	$count_template = __( '%1$d of %2$d rows shown', 'lineweb-blocks' );
	$classes       = 'lwb-data-table is-mobile-' . $mobile_mode . ( $sticky_header ? ' has-sticky-header' : '' );
	$wrapper       = get_block_wrapper_attributes(
		array(
			'class' => $classes,
			'style' => '--lwb-accent:' . $accent . ';',
		)
	);
	?>
<section <?php echo $wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?> data-wp-interactive="linewebDataTable" data-lwb-count-template="<?php echo esc_attr( $count_template ); ?>">
	<header class="lwb-data-table__header">
		<?php if ( ! empty( $attributes['eyebrow'] ) ) : ?><p class="lwb-data-table__eyebrow"><?php echo wp_kses_post( $attributes['eyebrow'] ); ?></p><?php endif; ?>
		<h<?php echo esc_attr( $heading_level ); ?> class="lwb-data-table__heading"><?php echo wp_kses_post( $attributes['heading'] ?? '' ); ?></h<?php echo esc_attr( $heading_level ); ?>>
		<?php if ( ! empty( $attributes['description'] ) ) : ?><p class="lwb-data-table__description"><?php echo wp_kses_post( $attributes['description'] ); ?></p><?php endif; ?>
	</header>

	<?php if ( ! empty( $attributes['showSearch'] ) ) : ?>
		<label class="lwb-data-table__search"><span><?php echo esc_html( $search_label ); ?></span><input type="search" autocomplete="off" data-wp-on--input="actions.search" /></label>
	<?php endif; ?>

	<div class="lwb-data-table__scroll" role="region" aria-label="<?php echo esc_attr( $caption ); ?>" tabindex="0">
		<table>
			<caption class="<?php echo empty( $attributes['showCaption'] ) ? 'screen-reader-text' : ''; ?>"><?php echo esc_html( $caption ); ?></caption>
			<thead><tr>
				<?php foreach ( $columns as $column_index => $column ) : ?>
					<th scope="col" aria-sort="none">
						<?php if ( ! empty( $attributes['enableSorting'] ) ) : ?>
							<button type="button" data-lwb-sort-column="<?php echo esc_attr( $column_index ); ?>" data-wp-on--click="actions.sort" aria-label="<?php echo esc_attr( sprintf( /* translators: %s: table column label. */ __( 'Sort by %s', 'lineweb-blocks' ), $column ) ); ?>"><span><?php echo esc_html( $column ); ?></span><span data-lwb-sort-indicator aria-hidden="true">↕</span></button>
						<?php else : ?>
							<?php echo esc_html( $column ); ?>
						<?php endif; ?>
					</th>
				<?php endforeach; ?>
			</tr></thead>
			<tbody>
				<?php foreach ( $rows as $row ) : ?>
					<tr data-lwb-table-row data-lwb-row-search="<?php echo esc_attr( implode( ' ', $row ) ); ?>">
						<?php foreach ( $row as $column_index => $cell ) : ?>
							<td data-label="<?php echo esc_attr( $columns[ $column_index ] ); ?>" data-lwb-sort-value="<?php echo esc_attr( $cell ); ?>"><?php echo esc_html( $cell ); ?></td>
						<?php endforeach; ?>
					</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
	</div>
	<p class="lwb-data-table__status" aria-live="polite" data-lwb-table-status><?php echo esc_html( sprintf( $count_template, count( $rows ), count( $rows ) ) ); ?></p>
	<p class="lwb-data-table__empty" data-lwb-table-empty hidden><?php echo esc_html( $empty_label ); ?></p>
</section>
	<?php
} )( $attributes );
