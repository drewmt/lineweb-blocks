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

	register_block_pattern(
		'lineweb/searchable-service-directory',
		array(
			'title'       => __( 'Searchable service directory', 'lineweb-blocks' ),
			'description' => __( 'A searchable and sortable data table for services, owners, and availability.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/data-table' ),
			'content'     => '<!-- wp:lineweb/data-table {"heading":"Service directory","description":"Search by service, owner, or availability.","caption":"Available services","columns":["Service","Owner","Availability"],"rows":[["Discovery workshop","Strategy team","Available"],["Content review","Editorial team","By appointment"],["Accessibility review","Quality team","Available"]]} /-->',
		)
	);

	register_block_pattern(
		'lineweb/resource-center',
		array(
			'title'       => __( 'Resource center', 'lineweb-blocks' ),
			'description' => __( 'A searchable library starter for guides, templates, and policies.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/resource-library' ),
			'content'     => '<!-- wp:lineweb/resource-library {"heading":"Resource center","description":"Use search or choose a category to find the right material."} --><!-- wp:lineweb/resource-item {"title":"Getting started guide","description":"Replace this example with a practical guide for your readers.","category":"Guides","format":"Web page","linkLabel":"Read guide"} /--><!-- wp:lineweb/resource-item {"title":"Project brief","description":"Replace this example with a reusable downloadable template.","category":"Templates","format":"Document","linkLabel":"View template"} /--><!-- wp:lineweb/resource-item {"title":"Support policy","description":"Explain scope, response expectations, and escalation routes.","category":"Policies","format":"Web page","linkLabel":"Read policy"} /--><!-- /wp:lineweb/resource-library -->',
		)
	);

	register_block_pattern(
		'lineweb/balanced-review-summary',
		array(
			'title'       => __( 'Balanced review summary', 'lineweb-blocks' ),
			'description' => __( 'An evidence-led pros, cons, best-fit, and verdict section without a rating.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/pros-cons' ),
			'content'     => '<!-- wp:lineweb/pros-cons {"heading":"What works well — and what to consider","description":"Replace every point with evidence from your own review.","pros":["Add a verified advantage","Explain a practical benefit"],"cons":["Add a verified limitation","Explain an important trade-off"],"verdict":"Summarize the decision without hiding the limitations.","bestFor":"Describe the audience or situation that benefits most"} /-->',
		)
	);

	register_block_pattern(
		'lineweb/client-project-process',
		array(
			'title'       => __( 'Client project process', 'lineweb-blocks' ),
			'description' => __( 'A practical discovery, planning, delivery, and review timeline.', 'lineweb-blocks' ),
			'categories'  => array( 'lineweb' ),
			'blockTypes'  => array( 'lineweb/process-timeline' ),
			'content'     => '<!-- wp:lineweb/process-timeline {"eyebrow":"Project process","heading":"Know what happens at every stage","description":"Replace each milestone with your real scope, owner, timing, and expected outcome.","items":[{"meta":"Step 1","title":"Discovery","description":"Define the goal, audience, constraints, and information needed before work begins.","status":"complete","linkLabel":"","linkUrl":""},{"meta":"Step 2","title":"Plan","description":"Agree the scope, owners, sequence, deliverables, and review points.","status":"current","linkLabel":"","linkUrl":""},{"meta":"Step 3","title":"Deliver","description":"Complete the work in reviewable stages and verify the result against the agreed goal.","status":"upcoming","linkLabel":"","linkUrl":""},{"meta":"Step 4","title":"Review and next actions","description":"Record decisions, hand over the result, and make the next action explicit.","status":"upcoming","linkLabel":"","linkUrl":""}]} /-->',
		)
	);
}
add_action( 'init', 'lineweb_blocks_register_patterns', 20 );
