<?php
/**
 * Shared validation, formatting, and calculation helpers.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Keep a plain-text block attribute within a predictable length.
 *
 * @param mixed $value      Raw attribute value.
 * @param int   $max_length Maximum number of characters.
 * @return string
 */
function lineweb_blocks_text_attribute( $value, $max_length = 80 ) {
	$value = sanitize_text_field( is_scalar( $value ) ? (string) $value : '' );

	if ( function_exists( 'mb_substr' ) ) {
		return mb_substr( $value, 0, $max_length );
	}

	return substr( $value, 0, $max_length );
}

/**
 * Normalize a bounded numeric block attribute.
 *
 * @param mixed $value    Raw value.
 * @param float $minimum  Minimum accepted value.
 * @param float $maximum  Maximum accepted value.
 * @param float $fallback Fallback for non-numeric input.
 * @return float
 */
function lineweb_blocks_number_attribute( $value, $minimum, $maximum, $fallback = 0.0 ) {
	if ( ! is_numeric( $value ) ) {
		return $fallback;
	}

	return min( $maximum, max( $minimum, (float) $value ) );
}

/**
 * Return an accent color that preserves readable text on accent surfaces.
 *
 * @param mixed $value Raw accent color.
 * @return string
 */
function lineweb_blocks_accent_color( $value ) {
	$default = '#b5472c';
	$allowed = array( $default, '#26547c', '#23613f', '#704264' );
	$color   = sanitize_hex_color( is_scalar( $value ) ? (string) $value : '' );
	$color   = $color ? strtolower( $color ) : '';

	return in_array( $color, $allowed, true ) ? $color : $default;
}

/**
 * Format a price for server-rendered pricing cards.
 *
 * Numeric values use the active WordPress locale. Short non-numeric values,
 * such as "Custom", remain available for enterprise plans.
 *
 * @param mixed  $raw_price         Raw price attribute.
 * @param mixed  $raw_currency      Currency symbol or short code.
 * @param string $currency_position Either "before" or "after".
 * @return string
 */
function lineweb_blocks_format_price( $raw_price, $raw_currency, $currency_position = 'before' ) {
	$price    = lineweb_blocks_text_attribute( $raw_price, 32 );
	$currency = lineweb_blocks_text_attribute( $raw_currency, 8 );
	$position = 'after' === $currency_position ? 'after' : 'before';

	if ( '' === $price ) {
		return esc_html__( 'Custom', 'lineweb-blocks' );
	}

	$normalized = str_replace( ',', '.', $price );

	if ( preg_match( '/^\d{1,9}(?:\.\d{1,2})?$/', $normalized ) ) {
		$decimals  = false !== strpos( $normalized, '.' ) ? strlen( substr( strrchr( $normalized, '.' ), 1 ) ) : 0;
		$formatted = number_format_i18n( (float) $normalized, $decimals );

		if ( '' === $currency ) {
			return $formatted;
		}

		return 'after' === $position
			? $formatted . "\u{00A0}" . $currency
			: $currency . $formatted;
	}

	return $price;
}

/**
 * Return a truthful annual saving only when both prices are numeric.
 *
 * @param mixed $monthly_price Monthly price.
 * @param mixed $annual_price  Annual price.
 * @return float|null
 */
function lineweb_blocks_annual_savings( $monthly_price, $annual_price ) {
	$monthly = str_replace( ',', '.', lineweb_blocks_text_attribute( $monthly_price, 32 ) );
	$annual  = str_replace( ',', '.', lineweb_blocks_text_attribute( $annual_price, 32 ) );

	if ( ! is_numeric( $monthly ) || ! is_numeric( $annual ) ) {
		return null;
	}

	$savings = ( (float) $monthly * 12 ) - (float) $annual;
	return $savings > 0 ? round( $savings, 2 ) : null;
}

/**
 * Format a bounded numeric amount with a currency symbol.
 *
 * @param float  $amount            Numeric amount.
 * @param mixed  $raw_currency      Currency symbol or short code.
 * @param string $currency_position Either "before" or "after".
 * @return string
 */
function lineweb_blocks_format_amount( $amount, $raw_currency, $currency_position = 'before' ) {
	$currency = lineweb_blocks_text_attribute( $raw_currency, 8 );
	$position = 'after' === $currency_position ? 'after' : 'before';
	$number   = (float) $amount;
	$sign     = $number < 0 ? '−' : '';
	$formatted = number_format_i18n( abs( $number ), 0 );

	if ( '' === $currency ) {
		return $sign . $formatted;
	}

	return 'after' === $position
		? $sign . $formatted . "\u{00A0}" . $currency
		: $sign . $currency . $formatted;
}

/**
 * Calculate deterministic ROI outputs from the supplied assumptions.
 *
 * @param float $monthly_cost  Recurring monthly cost.
 * @param float $monthly_value Recurring monthly value.
 * @param float $setup_cost    One-time cost.
 * @param int   $months        Time horizon in months.
 * @return array<string, float|null>
 */
function lineweb_blocks_calculate_roi( $monthly_cost, $monthly_value, $setup_cost, $months ) {
	$total_cost  = ( $monthly_cost * $months ) + $setup_cost;
	$total_value = $monthly_value * $months;
	$net_return  = $total_value - $total_cost;
	$roi         = $total_cost > 0 ? ( $net_return / $total_cost ) * 100 : 0.0;
	$monthly_net = $monthly_value - $monthly_cost;
	$payback     = $monthly_net > 0 ? $setup_cost / $monthly_net : null;

	return array(
		'totalCost'    => $total_cost,
		'totalValue'   => $total_value,
		'netReturn'    => $net_return,
		'roi'          => $roi,
		'paybackMonths' => $payback,
	);
}

/**
 * Validate an ISO calendar date used for evidence freshness.
 *
 * @param mixed $value Raw date value.
 * @return string
 */
function lineweb_blocks_date_attribute( $value ) {
	$date = lineweb_blocks_text_attribute( $value, 10 );

	if ( ! preg_match( '/^(\d{4})-(\d{2})-(\d{2})$/', $date, $matches ) ) {
		return '';
	}

	return checkdate( (int) $matches[2], (int) $matches[3], (int) $matches[1] ) ? $date : '';
}

/**
 * Normalize a bounded process timeline for trusted server rendering.
 *
 * @param mixed $raw_items Raw timeline items.
 * @return array<int, array<string, string>>
 */
function lineweb_blocks_normalize_timeline_items( $raw_items ) {
	$items    = is_array( $raw_items ) ? array_slice( $raw_items, 0, 12 ) : array();
	$allowed  = array( 'complete', 'current', 'upcoming' );
	$normalized = array();

	foreach ( $items as $index => $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}

		$title = lineweb_blocks_text_attribute( $item['title'] ?? '', 140 );
		if ( '' === $title ) {
			continue;
		}

		$status = sanitize_key( $item['status'] ?? 'upcoming' );
		$default_meta = sprintf(
			/* translators: %d: timeline step number. */
			__( 'Step %d', 'lineweb-blocks' ),
			$index + 1
		);
		$normalized[] = array(
			'meta'        => lineweb_blocks_text_attribute( $item['meta'] ?? $default_meta, 80 ),
			'title'       => $title,
			'description' => lineweb_blocks_text_attribute( $item['description'] ?? '', 360 ),
			'status'      => in_array( $status, $allowed, true ) ? $status : 'upcoming',
			'linkLabel'   => lineweb_blocks_text_attribute( $item['linkLabel'] ?? '', 80 ),
			'linkUrl'     => esc_url_raw( is_scalar( $item['linkUrl'] ?? null ) ? (string) $item['linkUrl'] : '' ),
		);
	}

	return $normalized;
}
