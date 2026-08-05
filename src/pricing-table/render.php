<?php
/**
 * Server-rendered pricing table wrapper.
 *
 * @package Lineweb_Pricing
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content ) {
	$eyebrow            = $attributes['eyebrow'] ?? '';
	$heading            = $attributes['heading'] ?? '';
	$description        = $attributes['description'] ?? '';
	$heading_level      = isset( $attributes['headingLevel'] ) ? (int) $attributes['headingLevel'] : 2;
	$heading_level      = min( 5, max( 2, $heading_level ) );
	$heading_tag        = 'h' . $heading_level;
	$billing_cycle      = 'annual' === ( $attributes['billingCycle'] ?? 'monthly' ) ? 'annual' : 'monthly';
	$billing_mode       = 'single' === ( $attributes['billingMode'] ?? 'monthly-annual' ) ? 'single' : 'monthly-annual';
	if ( 'single' === $billing_mode ) {
		$billing_cycle = 'single';
	}
	$monthly_label      = lineweb_blocks_text_attribute( $attributes['monthlyLabel'] ?? __( 'Monthly', 'lineweb-blocks' ), 40 );
	$annual_label       = lineweb_blocks_text_attribute( $attributes['annualLabel'] ?? __( 'Annual', 'lineweb-blocks' ), 40 );
	$annual_note        = lineweb_blocks_text_attribute( $attributes['annualNote'] ?? '', 60 );
	$currency_symbol    = lineweb_blocks_text_attribute( $attributes['currencySymbol'] ?? '€', 8 );
	$currency_position  = 'after' === ( $attributes['currencyPosition'] ?? 'before' ) ? 'after' : 'before';
	$monthly_suffix     = lineweb_blocks_text_attribute( $attributes['monthlySuffix'] ?? '/ month', 32 );
	$annual_suffix      = lineweb_blocks_text_attribute( $attributes['annualSuffix'] ?? '/ year', 32 );
	$single_suffix      = lineweb_blocks_text_attribute( $attributes['singleSuffix'] ?? 'one time', 32 );
	$accent_color       = lineweb_blocks_accent_color( $attributes['accentColor'] ?? '' );
	$wrapper_style      = '--lwp-accent:' . $accent_color . ';';
	$wrapper_attributes = get_block_wrapper_attributes(
		array(
			'class' => 'lwp-pricing',
			'style' => $wrapper_style,
		)
	);
	?>

<section
	<?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	data-wp-interactive="linewebPricing"
	<?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Core returns an escaped data-wp-context attribute.
	echo wp_interactivity_data_wp_context(
		array(
			'billingCycle'  => $billing_cycle,
			'currencySymbol' => $currency_symbol,
			'currencyPosition' => $currency_position,
			'monthlySuffix' => $monthly_suffix,
			'annualSuffix'  => $annual_suffix,
			'singleSuffix'  => $single_suffix,
		)
	);
	?>
>
	<div class="lwp-pricing__header">
		<div class="lwp-pricing__intro">
			<?php if ( '' !== trim( wp_strip_all_tags( $eyebrow ) ) ) : ?>
				<p class="lwp-pricing__eyebrow"><?php echo wp_kses_post( $eyebrow ); ?></p>
			<?php endif; ?>

			<<?php echo esc_attr( $heading_tag ); ?> class="lwp-pricing__heading">
				<?php echo wp_kses_post( $heading ); ?>
			</<?php echo esc_attr( $heading_tag ); ?>>

			<?php if ( '' !== trim( wp_strip_all_tags( $description ) ) ) : ?>
				<p class="lwp-pricing__description"><?php echo wp_kses_post( $description ); ?></p>
			<?php endif; ?>
		</div>

		<?php if ( 'monthly-annual' === $billing_mode ) : ?>
		<div
			class="lwp-pricing__billing"
			role="group"
			aria-label="<?php esc_attr_e( 'Billing period', 'lineweb-blocks' ); ?>"
		>
			<button
				type="button"
				class="<?php echo 'monthly' === $billing_cycle ? 'is-active' : ''; ?>"
				aria-pressed="<?php echo 'monthly' === $billing_cycle ? 'true' : 'false'; ?>"
				data-wp-on--click="actions.showMonthly"
				data-wp-bind--aria-pressed="state.isMonthly"
				data-wp-class--is-active="state.isMonthly"
			>
				<?php echo esc_html( $monthly_label ); ?>
			</button>
			<button
				type="button"
				class="<?php echo 'annual' === $billing_cycle ? 'is-active' : ''; ?>"
				aria-pressed="<?php echo 'annual' === $billing_cycle ? 'true' : 'false'; ?>"
				data-wp-on--click="actions.showAnnual"
				data-wp-bind--aria-pressed="state.isAnnual"
				data-wp-class--is-active="state.isAnnual"
			>
				<span><?php echo esc_html( $annual_label ); ?></span>
				<?php if ( '' !== $annual_note ) : ?>
					<small><?php echo esc_html( $annual_note ); ?></small>
				<?php endif; ?>
			</button>
		</div>
		<?php endif; ?>
	</div>

	<div class="lwp-pricing__plans">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Rendered inner blocks. ?>
	</div>
</section>
	<?php
} )( $attributes, $content );
