<?php
/**
 * Server-rendered ROI calculator.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes ) {
	$eyebrow          = $attributes['eyebrow'] ?? '';
	$heading          = $attributes['heading'] ?? '';
	$description      = $attributes['description'] ?? '';
	$disclaimer       = $attributes['disclaimer'] ?? '';
	$heading_level    = isset( $attributes['headingLevel'] ) ? (int) $attributes['headingLevel'] : 2;
	$heading_level    = min( 5, max( 2, $heading_level ) );
	$heading_tag      = 'h' . $heading_level;
	$monthly_cost     = lineweb_blocks_number_attribute( $attributes['monthlyCost'] ?? 2500, 0, 100000000, 2500 );
	$monthly_value    = lineweb_blocks_number_attribute( $attributes['monthlyValue'] ?? 4200, 0, 100000000, 4200 );
	$setup_cost       = lineweb_blocks_number_attribute( $attributes['setupCost'] ?? 3000, 0, 100000000, 3000 );
	$months           = (int) lineweb_blocks_number_attribute( $attributes['months'] ?? 12, 1, 120, 12 );
	$currency_symbol  = lineweb_blocks_text_attribute( $attributes['currencySymbol'] ?? '€', 8 );
	$currency_position = 'after' === ( $attributes['currencyPosition'] ?? 'before' ) ? 'after' : 'before';
	$monthly_cost_label = lineweb_blocks_text_attribute( $attributes['monthlyCostLabel'] ?? __( 'Monthly cost', 'lineweb-blocks' ), 80 );
	$monthly_value_label = lineweb_blocks_text_attribute( $attributes['monthlyValueLabel'] ?? __( 'Monthly value created', 'lineweb-blocks' ), 80 );
	$setup_cost_label  = lineweb_blocks_text_attribute( $attributes['setupCostLabel'] ?? __( 'One-time cost', 'lineweb-blocks' ), 80 );
	$months_input_label = lineweb_blocks_text_attribute( $attributes['monthsInputLabel'] ?? __( 'Time horizon in months', 'lineweb-blocks' ), 80 );
	$roi_result_label  = lineweb_blocks_text_attribute( $attributes['roiResultLabel'] ?? __( 'Estimated ROI', 'lineweb-blocks' ), 80 );
	$total_cost_label  = lineweb_blocks_text_attribute( $attributes['totalCostLabel'] ?? __( 'Total investment', 'lineweb-blocks' ), 80 );
	$net_return_label  = lineweb_blocks_text_attribute( $attributes['netReturnLabel'] ?? __( 'Net return', 'lineweb-blocks' ), 80 );
	$payback_label     = lineweb_blocks_text_attribute( $attributes['paybackLabel'] ?? __( 'Estimated payback', 'lineweb-blocks' ), 80 );
	$accent_color     = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '#23613f' );
	$results          = lineweb_blocks_calculate_roi( $monthly_cost, $monthly_value, $setup_cost, $months );
	$not_reached      = __( 'Not reached', 'lineweb-blocks' );
	$months_label     = __( 'months', 'lineweb-blocks' );
	$payback          = null === $results['paybackMonths']
		? $not_reached
		: sprintf(
			/* translators: %s: number of months. */
			__( '%s months', 'lineweb-blocks' ),
			number_format_i18n( $results['paybackMonths'], 1 )
		);
	$wrapper_attributes = get_block_wrapper_attributes(
		array(
			'class' => 'lwb-roi',
			'style' => '--lwb-accent:' . $accent_color . ';',
		)
	);
	?>

<section
	<?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	data-wp-interactive="linewebRoi"
	<?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Core returns an escaped data-wp-context attribute.
	echo wp_interactivity_data_wp_context(
		array(
			'monthlyCost'     => $monthly_cost,
			'monthlyValue'    => $monthly_value,
			'setupCost'       => $setup_cost,
			'months'          => $months,
			'currencySymbol'  => $currency_symbol,
			'currencyPosition' => $currency_position,
			'notReached'      => $not_reached,
			'monthsLabel'     => $months_label,
		)
	);
	?>
>
	<div class="lwb-roi__intro">
		<?php if ( '' !== trim( wp_strip_all_tags( $eyebrow ) ) ) : ?>
			<p class="lwb-roi__eyebrow"><?php echo wp_kses_post( $eyebrow ); ?></p>
		<?php endif; ?>

		<<?php echo esc_attr( $heading_tag ); ?> class="lwb-roi__heading"><?php echo wp_kses_post( $heading ); ?></<?php echo esc_attr( $heading_tag ); ?>>

		<?php if ( '' !== trim( wp_strip_all_tags( $description ) ) ) : ?>
			<p class="lwb-roi__description"><?php echo wp_kses_post( $description ); ?></p>
		<?php endif; ?>
	</div>

	<div class="lwb-roi__workbench">
		<div class="lwb-roi__inputs">
			<label>
				<span><?php echo esc_html( $monthly_cost_label ); ?></span>
				<input type="number" min="0" max="100000000" step="100" value="<?php echo esc_attr( $monthly_cost ); ?>" data-wp-on--input="actions.updateMonthlyCost" data-wp-bind--value="context.monthlyCost">
			</label>
			<label>
				<span><?php echo esc_html( $monthly_value_label ); ?></span>
				<input type="number" min="0" max="100000000" step="100" value="<?php echo esc_attr( $monthly_value ); ?>" data-wp-on--input="actions.updateMonthlyValue" data-wp-bind--value="context.monthlyValue">
			</label>
			<label>
				<span><?php echo esc_html( $setup_cost_label ); ?></span>
				<input type="number" min="0" max="100000000" step="100" value="<?php echo esc_attr( $setup_cost ); ?>" data-wp-on--input="actions.updateSetupCost" data-wp-bind--value="context.setupCost">
			</label>
			<label>
				<span><?php echo esc_html( $months_input_label ); ?></span>
				<input type="number" min="1" max="120" step="1" value="<?php echo esc_attr( $months ); ?>" data-wp-on--input="actions.updateMonths" data-wp-bind--value="context.months">
			</label>
		</div>

		<div class="lwb-roi__results" aria-live="polite" aria-atomic="true">
			<p class="lwb-roi__result lwb-roi__result--hero">
				<span><?php echo esc_html( $roi_result_label ); ?></span>
				<strong data-wp-text="state.roiText"><?php echo esc_html( number_format_i18n( $results['roi'], 1 ) . '%' ); ?></strong>
			</p>
			<p class="lwb-roi__result">
				<span><?php echo esc_html( $total_cost_label ); ?></span>
				<strong data-wp-text="state.totalCostText"><?php echo esc_html( lineweb_blocks_format_amount( $results['totalCost'], $currency_symbol, $currency_position ) ); ?></strong>
			</p>
			<p class="lwb-roi__result" data-wp-class--is-negative="state.isNegative">
				<span><?php echo esc_html( $net_return_label ); ?></span>
				<strong data-wp-text="state.netReturnText"><?php echo esc_html( lineweb_blocks_format_amount( $results['netReturn'], $currency_symbol, $currency_position ) ); ?></strong>
			</p>
			<p class="lwb-roi__result">
				<span><?php echo esc_html( $payback_label ); ?></span>
				<strong data-wp-text="state.paybackText"><?php echo esc_html( $payback ); ?></strong>
			</p>
		</div>
	</div>

	<?php if ( '' !== trim( wp_strip_all_tags( $disclaimer ) ) ) : ?>
		<p class="lwb-roi__disclaimer"><?php echo wp_kses_post( $disclaimer ); ?></p>
	<?php endif; ?>
</section>
	<?php
} )( $attributes );
