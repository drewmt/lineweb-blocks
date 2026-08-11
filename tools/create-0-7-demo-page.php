<?php
/** Create an idempotent local showcase for the Blocks 0.7 features. */

defined( 'ABSPATH' ) || exit;

if ( ! in_array( wp_get_environment_type(), array( 'local', 'development' ), true ) ) {
	WP_CLI::error( 'The 0.7 demo creator is restricted to local/development environments.' );
}

$commerce_file = WP_PLUGIN_DIR . '/lineweb-commerce/lineweb-commerce.php';
$before_url    = plugins_url( 'tools/demo-assets/starter.png', $commerce_file );
$after_url     = plugins_url( 'tools/demo-assets/growth.png', $commerce_file );
$content       = serialize_blocks(
	array(
		array(
			'blockName'    => 'core/heading',
			'attrs'        => array( 'level' => 1 ),
			'innerBlocks'  => array(),
			'innerHTML'    => '<h1 class="wp-block-heading">Process Timeline &amp; Before/After</h1>',
			'innerContent' => array( '<h1 class="wp-block-heading">Process Timeline &amp; Before/After</h1>' ),
		),
		array(
			'blockName'    => 'core/paragraph',
			'attrs'        => array(),
			'innerBlocks'  => array(),
			'innerHTML'    => '<p>Two practical blocks for explaining a real workflow and showing an honest visual change.</p>',
			'innerContent' => array( '<p>Two practical blocks for explaining a real workflow and showing an honest visual change.</p>' ),
		),
		array(
			'blockName'    => 'lineweb/process-timeline',
			'attrs'        => array(
				'align'       => 'wide',
				'eyebrow'     => 'Project process',
				'heading'     => 'A clear path from brief to delivery',
				'description' => 'Each milestone explains what happens, what is complete, and what comes next.',
				'items'       => array(
					array( 'meta' => 'Step 1', 'title' => 'Discovery', 'description' => 'Clarify the audience, goal, constraints, and information needed.', 'status' => 'complete', 'linkLabel' => '', 'linkUrl' => '' ),
					array( 'meta' => 'Step 2', 'title' => 'Plan', 'description' => 'Agree the scope, responsibilities, sequence, and review points.', 'status' => 'complete', 'linkLabel' => '', 'linkUrl' => '' ),
					array( 'meta' => 'Step 3', 'title' => 'Build and verify', 'description' => 'Deliver in reviewable stages and test the result against the goal.', 'status' => 'current', 'linkLabel' => '', 'linkUrl' => '' ),
					array( 'meta' => 'Step 4', 'title' => 'Handover', 'description' => 'Document the result and make ownership of the next action explicit.', 'status' => 'upcoming', 'linkLabel' => '', 'linkUrl' => '' ),
				),
			),
			'innerBlocks'  => array(),
			'innerHTML'    => '',
			'innerContent' => array(),
		),
		array(
			'blockName'    => 'lineweb/before-after',
			'attrs'        => array(
				'align'       => 'wide',
				'beforeUrl'   => $before_url,
				'afterUrl'    => $after_url,
				'beforeAlt'   => 'Synthetic starter product before the change',
				'afterAlt'    => 'Synthetic growth product after the change',
				'beforeLabel' => 'Before',
				'afterLabel'  => 'After',
				'caption'     => 'Synthetic demo images; replace them with truthful, matching source images.',
			),
			'innerBlocks'  => array(),
			'innerHTML'    => '',
			'innerContent' => array(),
		),
	)
);

$existing = get_page_by_path( 'lineweb-blocks-0-7-demo', OBJECT, 'page' );
$post     = array(
	'post_type'      => 'page',
	'post_status'    => 'publish',
	'post_title'     => 'Lineweb Blocks 0.7 Demo',
	'post_name'      => 'lineweb-blocks-0-7-demo',
	'post_content'   => $content,
	'comment_status' => 'closed',
	'ping_status'    => 'closed',
);
if ( $existing instanceof WP_Post ) {
	$post['ID'] = $existing->ID;
}

$post_id = wp_insert_post( $post, true );
if ( is_wp_error( $post_id ) ) {
	WP_CLI::error( $post_id->get_error_message() );
}

WP_CLI::success( 'Blocks 0.7 demo: ' . get_permalink( $post_id ) );
