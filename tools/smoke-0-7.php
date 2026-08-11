<?php
/** Local WordPress smoke checks for the 0.7 blocks. */

defined( 'ABSPATH' ) || exit;

if ( ! in_array( wp_get_environment_type(), array( 'local', 'development' ), true ) ) {
	WP_CLI::error( 'The 0.7 smoke check is restricted to local/development environments.' );
}

$timeline = render_block(
	array(
		'blockName'    => 'lineweb/process-timeline',
		'attrs'        => array(
			'heading' => 'Smoke-test process',
			'items'   => array(
				array( 'meta' => 'Step 1', 'title' => 'Discover', 'status' => 'complete' ),
				array( 'meta' => 'Step 2', 'title' => 'Deliver', 'status' => 'current' ),
			),
		),
		'innerBlocks'  => array(),
		'innerHTML'    => '',
		'innerContent' => array(),
	)
);

if ( ! str_contains( $timeline, '<ol' ) || 2 !== substr_count( $timeline, '<li' ) || ! str_contains( $timeline, 'is-current' ) ) {
	WP_CLI::error( 'Process Timeline did not produce the expected semantic markup.' );
}

$comparison = render_block(
	array(
		'blockName'    => 'lineweb/before-after',
		'attrs'        => array(
			'beforeUrl' => home_url( '/before-smoke.jpg' ),
			'afterUrl'  => home_url( '/after-smoke.jpg' ),
			'beforeAlt' => 'Before smoke image',
			'afterAlt'  => 'After smoke image',
			'caption'   => 'Smoke comparison',
		),
		'innerBlocks'  => array(),
		'innerHTML'    => '',
		'innerContent' => array(),
	)
);

if (
	! str_contains( $comparison, 'type="range"' ) ||
	! str_contains( $comparison, 'min="10"' ) ||
	! str_contains( $comparison, 'aria-valuetext="50% after image revealed"' ) ||
	2 !== substr_count( $comparison, '<img' )
) {
	WP_CLI::error( 'Before & After Image did not produce the expected accessible markup.' );
}

WP_CLI::success( 'Blocks 0.7 registered and rendered semantic timeline and comparison markup.' );
