<?php
/** Minimal pure-helper regression tests without booting WordPress. */

define( 'ABSPATH', __DIR__ );

function sanitize_text_field( $value ) {
	return trim( wp_strip_all_tags( $value ) );
}
function wp_strip_all_tags( $value ) {
	return strip_tags( (string) $value );
}
function sanitize_hex_color( $value ) {
	return preg_match( '/^#[0-9a-f]{6}$/i', $value ) ? $value : '';
}
function sanitize_key( $value ) {
	return strtolower( preg_replace( '/[^a-z0-9_\-]/i', '', (string) $value ) );
}
function esc_url_raw( $value ) {
	return filter_var( $value, FILTER_VALIDATE_URL ) ? $value : '';
}
function esc_html__( $value ) {
	return $value;
}
function __( $value ) {
	return $value;
}
function number_format_i18n( $value, $decimals = 0 ) {
	return number_format( $value, $decimals, '.', ',' );
}

require_once dirname( __DIR__, 2 ) . '/includes/block-helpers.php';

$formatted = lineweb_blocks_format_price( '10', '€', 'after' );
if ( "10\u{00A0}€" !== $formatted || str_contains( $formatted, '\\u{' ) ) {
	fwrite( STDERR, "FAIL: price uses a real non-breaking space\n" );
	exit( 1 );
}

if ( 24.0 !== lineweb_blocks_annual_savings( '10', '96' ) ) {
	fwrite( STDERR, "FAIL: annual savings remain mathematical\n" );
	exit( 1 );
}

$timeline = lineweb_blocks_normalize_timeline_items(
	array(
		array( 'meta' => 'Step 1', 'title' => 'Discovery', 'status' => 'current', 'linkLabel' => 'Read', 'linkUrl' => 'https://example.com' ),
		array( 'title' => '<b>Plan</b>', 'status' => 'invalid', 'linkUrl' => 'javascript:alert(1)' ),
	)
);
if ( 2 !== count( $timeline ) || 'Plan' !== $timeline[1]['title'] || 'upcoming' !== $timeline[1]['status'] || '' !== $timeline[1]['linkUrl'] ) {
	fwrite( STDERR, "FAIL: timeline items are bounded and sanitized\n" );
	exit( 1 );
}

echo "PASS: PHP formatting, savings, and timeline helpers\n";
