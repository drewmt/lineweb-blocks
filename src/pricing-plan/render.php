<?php
/**
 * Server-rendered pricing plan card.
 *
 * @package Lineweb_Pricing
 */

defined( 'ABSPATH' ) || exit;

( static function ( $attributes, $content, $block ) {
	$name                 = $attributes['name'] ?? '';
	$description          = $attributes['description'] ?? '';
	$monthly_price        = $attributes['monthlyPrice'] ?? '';
	$annual_price         = $attributes['annualPrice'] ?? '';
	$featured             = ! empty( $attributes['featured'] );
	$featured_label       = lineweb_blocks_text_attribute( $attributes['featuredLabel'] ?? '', 40 );
	$billing_mode         = 'single' === ( $block->context['lineweb-pricing/billingMode'] ?? 'monthly-annual' ) ? 'single' : 'monthly-annual';
	$billing_cycle        = 'single' === $billing_mode ? 'single' : ( 'annual' === ( $block->context['lineweb-pricing/billingCycle'] ?? 'monthly' ) ? 'annual' : 'monthly' );
	$parent_heading_level = isset( $block->context['lineweb-pricing/headingLevel'] ) ? (int) $block->context['lineweb-pricing/headingLevel'] : 2;
	$parent_heading_level = min( 5, max( 2, $parent_heading_level ) );
	$plan_heading_tag     = 'h' . ( $parent_heading_level + 1 );
	$currency_symbol      = $block->context['lineweb-pricing/currencySymbol'] ?? '';
	$currency_position    = 'after' === ( $block->context['lineweb-pricing/currencyPosition'] ?? 'before' ) ? 'after' : 'before';
	$monthly_suffix       = lineweb_blocks_text_attribute( $block->context['lineweb-pricing/monthlySuffix'] ?? '/ month', 32 );
	$annual_suffix        = lineweb_blocks_text_attribute( $block->context['lineweb-pricing/annualSuffix'] ?? '/ year', 32 );
	$single_suffix        = lineweb_blocks_text_attribute( $block->context['lineweb-pricing/singleSuffix'] ?? 'one time', 32 );
	$monthly_display      = lineweb_blocks_format_price( $monthly_price, $currency_symbol, $currency_position );
	$annual_display       = lineweb_blocks_format_price( $annual_price, $currency_symbol, $currency_position );
	$current_display      = 'annual' === $billing_cycle ? $annual_display : $monthly_display;
	$current_suffix       = 'annual' === $billing_cycle ? $annual_suffix : ( 'single' === $billing_cycle ? $single_suffix : $monthly_suffix );
	$annual_savings       = lineweb_blocks_annual_savings( $monthly_price, $annual_price );
	$cta_label            = lineweb_blocks_text_attribute( $attributes['ctaLabel'] ?? '', 80 );
	$monthly_url          = esc_url( $attributes['monthlyUrl'] ?? '' );
	$annual_url           = esc_url( $attributes['annualUrl'] ?? '' );
	$current_url          = 'annual' === $billing_cycle ? $annual_url : $monthly_url;
	$wrapper_attributes   = get_block_wrapper_attributes(
		array(
			'class' => 'lwp-plan' . ( $featured ? ' is-featured' : '' ),
		)
	);
	?>

<article
	<?php echo $wrapper_attributes; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped ?>
	<?php
	// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Core returns an escaped data-wp-context attribute.
	echo wp_interactivity_data_wp_context(
		array(
			'monthlyDisplay' => $monthly_display,
			'annualDisplay'  => $annual_display,
			'monthlyUrl'     => $monthly_url,
			'annualUrl'      => $annual_url,
		)
	);
	?>
>
	<?php if ( $featured && '' !== $featured_label ) : ?>
		<p class="lwp-plan__badge"><?php echo esc_html( $featured_label ); ?></p>
	<?php endif; ?>

	<<?php echo esc_attr( $plan_heading_tag ); ?> class="lwp-plan__name"><?php echo wp_kses_post( $name ); ?></<?php echo esc_attr( $plan_heading_tag ); ?>>

	<?php if ( '' !== trim( wp_strip_all_tags( $description ) ) ) : ?>
		<p class="lwp-plan__description"><?php echo wp_kses_post( $description ); ?></p>
	<?php endif; ?>

	<p class="lwp-plan__price" aria-live="polite" aria-atomic="true">
		<span data-wp-text="state.currentPrice"><?php echo esc_html( $current_display ); ?></span>
		<small data-wp-text="state.currentSuffix"><?php echo esc_html( $current_suffix ); ?></small>
	</p>

	<?php if ( 'monthly-annual' === $billing_mode && null !== $annual_savings ) : ?>
		<p class="lwp-plan__savings">
			<?php
			printf(
				/* translators: %s: formatted annual saving. */
				esc_html__( 'Annual billing saves %s compared with 12 monthly payments.', 'lineweb-blocks' ),
				esc_html( lineweb_blocks_format_price( $annual_savings, $currency_symbol, $currency_position ) )
			);
			?>
		</p>
	<?php endif; ?>

	<?php if ( '' !== $cta_label && '' !== $current_url ) : ?>
		<p class="lwp-plan__cycle-cta"><a href="<?php echo esc_url( $current_url ); ?>" data-wp-bind--href="state.currentUrl"><?php echo esc_html( $cta_label ); ?></a></p>
	<?php endif; ?>

	<div class="lwp-plan__content">
		<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Rendered inner blocks. ?>
	</div>
</article>
	<?php
} )( $attributes, $content, $block );
