<?php
/**
 * Practical starting patterns for the Lineweb blocks.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register curated patterns with instructional, non-claiming content.
 */
function lineweb_blocks_register_patterns() {
	if ( ! function_exists( 'register_block_pattern' ) ) {
		return;
	}

	register_block_pattern_category(
		'lineweb',
		array( 'label' => __( 'Lineweb', 'lineweb-blocks' ) )
	);

	register_block_pattern(
		'lineweb/service-pricing',
		array(
			'title'       => __( 'Service pricing comparison', 'lineweb-blocks' ),
			'description' => __( 'Two clear service plans with a truthful annual comparison.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb', 'featured' ),
			'blockTypes'  => array( 'lineweb/pricing-table' ),
			'content'     => '<!-- wp:lineweb/pricing-table {"heading":"Choose the service level that fits","description":"Replace every price, term, feature and destination before publishing."} --><!-- wp:lineweb/pricing-plan {"name":"Essential","monthlyPrice":"49","annualPrice":"490"} --><!-- wp:list --><ul class="wp-block-list"><!-- wp:list-item --><li>Defined service scope</li><!-- /wp:list-item --><!-- wp:list-item --><li>Email support</li><!-- /wp:list-item --></ul><!-- /wp:list --><!-- /wp:lineweb/pricing-plan --><!-- wp:lineweb/pricing-plan {"name":"Complete","monthlyPrice":"99","annualPrice":"990","featured":true} --><!-- wp:list --><ul class="wp-block-list"><!-- wp:list-item --><li>Expanded service scope</li><!-- /wp:list-item --><!-- wp:list-item --><li>Priority support</li><!-- /wp:list-item --></ul><!-- /wp:list --><!-- /wp:lineweb/pricing-plan --><!-- /wp:lineweb/pricing-table -->',
		)
	);

	register_block_pattern(
		'lineweb/roi-business-case',
		array(
			'title'       => __( 'ROI business case', 'lineweb-blocks' ),
			'description' => __( 'A transparent starting model for costs, value and payback.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/roi-calculator' ),
			'content'     => '<!-- wp:lineweb/roi-calculator {"heading":"Model the business case","description":"Use your own measured costs and conservative value assumptions.","monthlyCost":1800,"monthlyValue":3200,"setupCost":2500,"months":12} /-->',
		)
	);

	register_block_pattern(
		'lineweb/service-comparison',
		array(
			'title'       => __( 'Product or service comparison', 'lineweb-blocks' ),
			'description' => __( 'A semantic comparison with two to five editable options and decision criteria.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/decision-matrix' ),
			'content'     => '<!-- wp:lineweb/decision-matrix {"heading":"Compare the options that matter","optionLabels":["Essential","Complete","Custom"],"featuredOptionIndex":1} /-->',
		)
	);

	register_block_pattern(
		'lineweb/evidence-case-study',
		array(
			'title'       => __( 'Evidence-backed case study', 'lineweb-blocks' ),
			'description' => __( 'A result, method and review card with visible source prompts.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/evidence-board' ),
			'content'     => '<!-- wp:lineweb/evidence-board {"heading":"What the evidence supports","description":"Replace these prompts with reviewed evidence and a source URL."} --><!-- wp:lineweb/evidence-item {"kicker":"Outcome","value":"Add measured result","statement":"State the measurement period, unit and baseline.","sourceLabel":"Add source"} /--><!-- wp:lineweb/evidence-item {"kicker":"Method","value":"Explain the method","statement":"Describe what changed and how the result was measured.","sourceLabel":"Add methodology"} /--><!-- wp:lineweb/evidence-item {"kicker":"Review","value":"Assign an owner","statement":"Review time-sensitive evidence before it becomes stale.","sourceLabel":"Add review owner"} /--><!-- /wp:lineweb/evidence-board -->',
		)
	);
}
add_action( 'init', 'lineweb_blocks_register_patterns', 20 );
