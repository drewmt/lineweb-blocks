<?php
/**
 * Server-rendered decision matrix.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$eyebrow          = $attributes['eyebrow'] ?? '';
	$heading          = $attributes['heading'] ?? '';
	$description      = $attributes['description'] ?? '';
	$heading_level    = isset( $attributes['headingLevel'] ) ? (int) $attributes['headingLevel'] : 2;
	$heading_level    = min( 5, max( 2, $heading_level ) );
	$heading_tag      = 'h' . $heading_level;
	$legacy_labels    = array(
		lineweb_blocks_text_attribute( $attributes['optionOneLabel'] ?? __( 'Starter', 'lineweb-blocks' ), 80 ),
		lineweb_blocks_text_attribute( $attributes['optionTwoLabel'] ?? __( 'Growth', 'lineweb-blocks' ), 80 ),
		lineweb_blocks_text_attribute( $attributes['optionThreeLabel'] ?? __( 'Scale', 'lineweb-blocks' ), 80 ),
	);
	$raw_option_labels = isset( $attributes['optionLabels'] ) && is_array( $attributes['optionLabels'] ) && count( $attributes['optionLabels'] ) >= 2
		? array_slice( $attributes['optionLabels'], 0, 5 )
		: $legacy_labels;
	$option_labels    = array_map(
		static function ( $label ) {
			return lineweb_blocks_text_attribute( $label, 80 );
		},
		$raw_option_labels
	);
	$legacy_featured  = array(
		'none'  => -1,
		'one'   => 0,
		'two'   => 1,
		'three' => 2,
	);
	$featured_index   = isset( $attributes['featuredOptionIndex'] ) && (int) $attributes['featuredOptionIndex'] >= 0
		? (int) $attributes['featuredOptionIndex']
		: ( $legacy_featured[ $attributes['featuredOption'] ?? 'two' ] ?? 1 );
	$featured_index   = $featured_index < count( $option_labels ) ? $featured_index : -1;
	$filter_enabled   = ! empty( $attributes['enableDifferenceFilter'] );
	$filter_label     = lineweb_blocks_text_attribute( $attributes['filterLabel'] ?? __( 'Show differences only', 'lineweb-blocks' ), 80 );
	$raw_rows         = isset( $attributes['rows'] ) && is_array( $attributes['rows'] ) ? array_slice( $attributes['rows'], 0, 20 ) : array();
	$accent_color     = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#26547c' );
	$rows             = array();

	foreach ( $raw_rows as $raw_row ) {
		if ( ! is_array( $raw_row ) ) {
			continue;
		}

		$raw_values = isset( $raw_row['values'] ) && is_array( $raw_row['values'] ) ? $raw_row['values'] : array();
		$values     = array();

		for ( $index = 0; $index < count( $option_labels ); $index++ ) {
			$values[] = lineweb_blocks_text_attribute( $raw_values[ $index ] ?? '', 120 );
		}

		$normalized_values = array_map(
			static function ( $value ) {
				return function_exists( 'mb_strtolower' ) ? mb_strtolower( trim( $value ) ) : strtolower( trim( $value ) );
			},
			$values
		);

		$rows[] = array(
			'feature'   => lineweb_blocks_text_attribute( $raw_row['feature'] ?? '', 120 ),
			'values'    => $values,
			'different' => count( array_unique( $normalized_values ) ) > 1,
		);
	}

	$wrapper_attributes = get_block_wrapper_attributes(
		array(
			'class' => 'lwb-matrix',
			'style' => '--lwb-accent:' . $accent_color . ';',
		)
	);
	?>

<section
	<?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	data-wp-interactive="linewebMatrix"
	<?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Core returns an escaped data-wp-context attribute.
	echo wp_interactivity_data_wp_context(
		array(
			'differencesOnly' => false,
			'allLabel'        => __( 'Showing all comparison rows', 'lineweb-blocks' ),
			'differencesLabel' => __( 'Showing only rows that differ', 'lineweb-blocks' ),
		)
	);
	?>
>
	<div class="lwb-matrix__header">
		<div>
			<?php if ( '' !== trim( wp_strip_all_tags( $eyebrow ) ) ) : ?>
				<p class="lwb-matrix__eyebrow"><?php echo wp_kses_post( $eyebrow ); ?></p>
			<?php endif; ?>
			<<?php echo esc_attr( $heading_tag ); ?> class="lwb-matrix__heading"><?php echo wp_kses_post( $heading ); ?></<?php echo esc_attr( $heading_tag ); ?>>
		</div>

		<?php if ( '' !== trim( wp_strip_all_tags( $description ) ) ) : ?>
			<p class="lwb-matrix__description"><?php echo wp_kses_post( $description ); ?></p>
		<?php endif; ?>
	</div>

	<?php if ( $filter_enabled ) : ?>
		<div class="lwb-matrix__filter">
			<button type="button" aria-pressed="false" data-wp-on--click="actions.toggleDifferences" data-wp-bind--aria-pressed="state.isDifferencesOnly" data-wp-class--is-active="state.isDifferencesOnly">
				<?php echo esc_html( $filter_label ); ?>
			</button>
			<span class="screen-reader-text" aria-live="polite" data-wp-text="state.filterStatus"><?php esc_html_e( 'Showing all comparison rows', 'lineweb-blocks' ); ?></span>
		</div>
	<?php endif; ?>

	<p class="lwb-matrix__scroll-hint"><?php esc_html_e( 'Scroll horizontally to compare all options.', 'lineweb-blocks' ); ?></p>

	<div class="lwb-matrix__scroll" role="region" aria-label="<?php esc_attr_e( 'Scrollable comparison table', 'lineweb-blocks' ); ?>" tabindex="0">
		<table>
			<caption class="screen-reader-text"><?php echo esc_html( wp_strip_all_tags( $heading ) ); ?></caption>
			<thead>
				<tr>
					<th scope="col"><?php esc_html_e( 'Feature', 'lineweb-blocks' ); ?></th>
					<?php foreach ( $option_labels as $index => $option_label ) : ?>
						<th scope="col" class="<?php echo $featured_index === $index ? 'is-featured' : ''; ?>"><?php echo esc_html( $option_label ); ?></th>
					<?php endforeach; ?>
				</tr>
			</thead>
			<tbody>
				<?php foreach ( $rows as $row ) : ?>
					<tr
						<?php
						// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Core returns an escaped data-wp-context attribute.
						echo wp_interactivity_data_wp_context( array( 'rowDifferent' => $row['different'] ) );
						?>
						data-wp-style--display="state.rowDisplay"
					>
						<th scope="row"><?php echo esc_html( $row['feature'] ); ?></th>
						<?php foreach ( $row['values'] as $index => $value ) : ?>
							<td class="<?php echo $featured_index === $index ? 'is-featured' : ''; ?>"><?php echo esc_html( $value ); ?></td>
						<?php endforeach; ?>
					</tr>
				<?php endforeach; ?>
			</tbody>
		</table>
	</div>
</section>
	<?php
} )( $attributes );
