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
function esc_html__( $value ) {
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

echo "PASS: PHP formatting and savings helpers\n";
