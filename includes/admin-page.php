<?php
/**
 * Branded administration home for Lineweb Blocks Suite.
 *
 * @package Lineweb_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Register the persistent suite home in the WordPress admin menu.
 */
function lineweb_blocks_register_admin_page() {
	add_menu_page(
		__( 'Lineweb Blocks Suite', 'lineweb-blocks' ),
		__( 'Lineweb Blocks', 'lineweb-blocks' ),
		'edit_posts',
		'lineweb-blocks',
		'lineweb_blocks_render_admin_page',
		'dashicons-screenoptions',
		58
	);
}
add_action( 'admin_menu', 'lineweb_blocks_register_admin_page' );

/**
 * Load the branded stylesheet only on the suite home.
 *
 * @param string $hook_suffix Current admin screen hook.
 */
function lineweb_blocks_admin_assets( $hook_suffix ) {
	if ( 'toplevel_page_lineweb-blocks' !== $hook_suffix ) {
		return;
	}

	wp_enqueue_style( 'dashicons' );
	wp_enqueue_style(
		'lineweb-blocks-admin',
		LINEWEB_BLOCKS_URL . 'assets/admin.css',
		array(),
		LINEWEB_BLOCKS_VERSION
	);
}
add_action( 'admin_enqueue_scripts', 'lineweb_blocks_admin_assets' );

/**
 * Remember that a newly activated plugin should show its welcome screen once.
 */
function lineweb_blocks_admin_activate() {
	update_option( 'lineweb_blocks_activation_redirect', 'yes', false );
}
register_activation_hook( LINEWEB_BLOCKS_FILE, 'lineweb_blocks_admin_activate' );

/**
 * Redirect the administrator once after an ordinary single-plugin activation.
 */
function lineweb_blocks_activation_redirect() {
	if ( 'yes' !== get_option( 'lineweb_blocks_activation_redirect' ) ) {
		return;
	}

	if ( ! current_user_can( 'activate_plugins' ) || wp_doing_ajax() || wp_doing_cron() ) {
		return;
	}

	delete_option( 'lineweb_blocks_activation_redirect' );

	if ( isset( $_GET['activate-multi'] ) || is_network_admin() ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Read-only redirect guard from core activation flow.
		return;
	}

	wp_safe_redirect( admin_url( 'admin.php?page=lineweb-blocks' ) );
	exit;
}
add_action( 'admin_init', 'lineweb_blocks_activation_redirect' );

/**
 * Add a direct suite link beside Deactivate on the Plugins screen.
 *
 * @param string[] $links Existing plugin action links.
 * @return string[]
 */
function lineweb_blocks_plugin_action_links( $links ) {
	$suite_link = sprintf(
		'<a href="%1$s">%2$s</a>',
		esc_url( admin_url( 'admin.php?page=lineweb-blocks' ) ),
		esc_html__( 'Explore suite', 'lineweb-blocks' )
	);

	array_unshift( $links, $suite_link );

	return $links;
}
add_filter( 'plugin_action_links_' . plugin_basename( LINEWEB_BLOCKS_FILE ), 'lineweb_blocks_plugin_action_links' );

/**
 * Render one linked feature summary.
 *
 * @param array<string, string> $feature Feature content.
 */
function lineweb_blocks_admin_feature_card( $feature ) {
	?>
	<a class="lineweb-suite-admin__feature-card" href="#<?php echo esc_attr( $feature['id'] ); ?>" aria-label="<?php echo esc_attr( sprintf( /* translators: %s: feature name. */ __( 'Explore %s', 'lineweb-blocks' ), $feature['title'] ) ); ?>">
		<span class="lineweb-suite-admin__icon" aria-hidden="true"><span class="dashicons <?php echo esc_attr( $feature['icon'] ); ?>"></span></span>
		<span>
			<span class="lineweb-suite-admin__feature-meta"><?php echo esc_html( $feature['meta'] ); ?></span>
			<h3><?php echo esc_html( $feature['title'] ); ?></h3>
			<p><?php echo esc_html( $feature['description'] ); ?></p>
		</span>
		<span class="lineweb-suite-admin__arrow" aria-hidden="true">↘</span>
	</a>
	<?php
}

/**
 * Render the Blocks Suite administration home.
 */
function lineweb_blocks_render_admin_page() {
	if ( ! current_user_can( 'edit_posts' ) ) {
		wp_die( esc_html__( 'You do not have permission to access this page.', 'lineweb-blocks' ) );
	}

	$features = array(
		array(
			'id'          => 'pricing-table',
			'icon'        => 'dashicons-chart-bar',
			'meta'        => __( 'Conversion', 'lineweb-blocks' ),
			'title'       => __( 'Pricing Table', 'lineweb-blocks' ),
			'description' => __( 'Present clear plans, feature lists, calls to action, and monthly or annual billing.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'roi-calculator',
			'icon'        => 'dashicons-calculator',
			'meta'        => __( 'Planning', 'lineweb-blocks' ),
			'title'       => __( 'ROI Calculator', 'lineweb-blocks' ),
			'description' => __( 'Turn transparent assumptions into live cost, value, return, and payback estimates.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'decision-matrix',
			'icon'        => 'dashicons-editor-table',
			'meta'        => __( 'Comparison', 'lineweb-blocks' ),
			'title'       => __( 'Decision Matrix', 'lineweb-blocks' ),
			'description' => __( 'Compare options in structured rows and let readers focus on meaningful differences.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'evidence-board',
			'icon'        => 'dashicons-yes-alt',
			'meta'        => __( 'Trust', 'lineweb-blocks' ),
			'title'       => __( 'Evidence Board', 'lineweb-blocks' ),
			'description' => __( 'Organize claims with sources, links, dates, and clear evidence status.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'cost-estimator',
			'icon'        => 'dashicons-money-alt',
			'meta'        => __( 'Estimation', 'lineweb-blocks' ),
			'title'       => __( 'Cost Estimator', 'lineweb-blocks' ),
			'description' => __( 'Explain fixed or ranged project costs with quantities, optional items, and a transparent total.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'readiness-checklist',
			'icon'        => 'dashicons-yes',
			'meta'        => __( 'Readiness', 'lineweb-blocks' ),
			'title'       => __( 'Readiness Checklist', 'lineweb-blocks' ),
			'description' => __( 'Guide readers through grouped required and optional steps with local progress and reset controls.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'data-table',
			'icon'        => 'dashicons-editor-table',
			'meta'        => __( 'Data', 'lineweb-blocks' ),
			'title'       => __( 'Data Table', 'lineweb-blocks' ),
			'description' => __( 'Publish searchable, sortable tables from safe spreadsheet paste with responsive mobile layouts.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'resource-library',
			'icon'        => 'dashicons-open-folder',
			'meta'        => __( 'Resources', 'lineweb-blocks' ),
			'title'       => __( 'Resource Library', 'lineweb-blocks' ),
			'description' => __( 'Organize guides, downloads, policies, and useful links with local search and category filters.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'pros-cons',
			'icon'        => 'dashicons-thumbs-up',
			'meta'        => __( 'Evaluation', 'lineweb-blocks' ),
			'title'       => __( 'Pros & Cons', 'lineweb-blocks' ),
			'description' => __( 'Summarize meaningful advantages, considerations, and a practical verdict without fake ratings.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'process-timeline',
			'icon'        => 'dashicons-editor-ol',
			'meta'        => __( 'Process', 'lineweb-blocks' ),
			'title'       => __( 'Process Timeline', 'lineweb-blocks' ),
			'description' => __( 'Explain steps, milestones, roadmaps, or company history in a clear sequence.', 'lineweb-blocks' ),
		),
		array(
			'id'          => 'before-after',
			'icon'        => 'dashicons-images-alt2',
			'meta'        => __( 'Visual proof', 'lineweb-blocks' ),
			'title'       => __( 'Before & After Image', 'lineweb-blocks' ),
			'description' => __( 'Compare two images with an accessible keyboard-controlled reveal slider.', 'lineweb-blocks' ),
		),
	);
	?>
	<div class="wrap lineweb-suite-admin">
		<section class="lineweb-suite-admin__hero" aria-labelledby="lineweb-blocks-title">
			<div>
				<p class="lineweb-suite-admin__eyebrow"><?php esc_html_e( 'Lineweb Blocks Suite', 'lineweb-blocks' ); ?></p>
				<h1 id="lineweb-blocks-title"><?php esc_html_e( 'Blocks that help people decide.', 'lineweb-blocks' ); ?></h1>
				<p class="lineweb-suite-admin__lede"><?php esc_html_e( 'Build clearer tables, timelines, visual comparisons, resource libraries, estimates, and evidence without leaving the native WordPress editor.', 'lineweb-blocks' ); ?></p>
				<div class="lineweb-suite-admin__actions">
					<a class="lineweb-suite-admin__button lineweb-suite-admin__button--primary" href="<?php echo esc_url( admin_url( 'post-new.php?post_type=page' ) ); ?>">
						<span class="dashicons dashicons-plus-alt2" aria-hidden="true"></span><?php esc_html_e( 'Create a page', 'lineweb-blocks' ); ?>
					</a>
					<a class="lineweb-suite-admin__button lineweb-suite-admin__button--secondary" href="#lineweb-blocks-features"><?php esc_html_e( 'Explore features', 'lineweb-blocks' ); ?></a>
				</div>
			</div>
			<aside class="lineweb-suite-admin__brand-card" aria-label="<?php esc_attr_e( 'Plugin status', 'lineweb-blocks' ); ?>">
				<img class="lineweb-suite-admin__brand-mark" src="<?php echo esc_url( LINEWEB_BLOCKS_URL . 'assets/lineweb-logo.png' ); ?>" alt="<?php esc_attr_e( 'Lineweb — Creative Digital Agency', 'lineweb-blocks' ); ?>" />
				<div class="lineweb-suite-admin__brand-status">
					<div class="lineweb-suite-admin__status"><?php esc_html_e( 'Blocks Suite is active', 'lineweb-blocks' ); ?></div>
					<p class="lineweb-suite-admin__brand-meta"><?php echo esc_html( sprintf( /* translators: %s: plugin version. */ __( 'Version %s · Native Gutenberg blocks', 'lineweb-blocks' ), LINEWEB_BLOCKS_VERSION ) ); ?></p>
				</div>
			</aside>
		</section>

		<div class="lineweb-suite-admin__quick-stats" aria-label="<?php esc_attr_e( 'Suite summary', 'lineweb-blocks' ); ?>">
			<div class="lineweb-suite-admin__stat"><strong><?php esc_html_e( '11 focused blocks', 'lineweb-blocks' ); ?></strong><span><?php esc_html_e( 'Useful, visible features', 'lineweb-blocks' ); ?></span></div>
			<div class="lineweb-suite-admin__stat"><strong><?php esc_html_e( 'Native editing', 'lineweb-blocks' ); ?></strong><span><?php esc_html_e( 'No shortcode workflow', 'lineweb-blocks' ); ?></span></div>
			<div class="lineweb-suite-admin__stat"><strong><?php esc_html_e( 'No tracking', 'lineweb-blocks' ); ?></strong><span><?php esc_html_e( 'No external runtime', 'lineweb-blocks' ); ?></span></div>
		</div>

		<section id="lineweb-blocks-features" class="lineweb-suite-admin__section" aria-labelledby="lineweb-blocks-features-title">
			<div class="lineweb-suite-admin__section-heading">
				<h2 id="lineweb-blocks-features-title"><?php esc_html_e( 'Choose the job you need to solve', 'lineweb-blocks' ); ?></h2>
				<p><?php esc_html_e( 'Select a feature to see where it belongs and how to start. Every block is configured directly in the editor.', 'lineweb-blocks' ); ?></p>
			</div>
			<div class="lineweb-suite-admin__feature-grid">
				<?php foreach ( $features as $feature ) : ?>
					<?php lineweb_blocks_admin_feature_card( $feature ); ?>
				<?php endforeach; ?>
			</div>
		</section>

		<section class="lineweb-suite-admin__section" aria-labelledby="lineweb-blocks-details-title">
			<div class="lineweb-suite-admin__section-heading">
				<h2 id="lineweb-blocks-details-title"><?php esc_html_e( 'What each block does', 'lineweb-blocks' ); ?></h2>
				<p><?php esc_html_e( 'Use them in pages and posts, or in product content where the WooCommerce block editor is enabled.', 'lineweb-blocks' ); ?></p>
			</div>
			<div class="lineweb-suite-admin__detail-grid">
				<article id="pricing-table" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Conversion', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Pricing Table', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A structured offer for services, memberships, or product bundles with nested pricing plans.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Single-price or monthly and annual modes', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Savings shown only when the numbers support them', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Responsive, accessible plan layout', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="roi-calculator" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Planning', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'ROI Calculator', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A transparent calculator for scenarios where costs and expected value need to be explained.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Custom labels and practical presets', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'ROI, net return, and payback outputs', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Transparent, server-rendered calculation model', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="decision-matrix" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Comparison', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Decision Matrix', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A semantic comparison for options that need more clarity than a simple feature checklist.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Two to five reorderable options', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Safe CSV or TSV paste and differences-only filter', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Mobile scroll guidance', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="evidence-board" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Trust', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Evidence Board', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A source-aware board for explaining what supports a claim and when it was reviewed.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Source names and links', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Missing, invalid, and stale evidence warnings', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Clear evidence states', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="cost-estimator" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Estimation', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Cost Estimator', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A practical estimate for projects and services, without checkout, submissions, or hidden calculation logic.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Required and optional line items', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Fixed or ranged costs with quantities', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Reset, disclaimer, and optional call to action', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="readiness-checklist" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Readiness', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Readiness Checklist', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A browser-only checklist for onboarding, project preparation, or service eligibility guidance.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Grouped required and optional steps', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Progress and reset controls', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'No profiling, scoring promise, or persistence', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="data-table" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Data', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Data Table', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A semantic data table for schedules, specifications, directories, research, and structured reference information.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Safe CSV, TSV, or semicolon-separated paste', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Optional search, natural sorting, and sticky header', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Horizontal-scroll or stacked-card mobile modes', 'lineweb-blocks' ); ?></li></ul>
				</article>
				<article id="resource-library" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Resources', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Resource Library', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A focused directory for guides, templates, downloads, policies, and curated external resources.', 'lineweb-blocks' ); ?></p>
					<ul><li><?php esc_html_e( 'Search and category filters without tracking', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Visible format and optional updated date', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Semantic resource cards with direct links', 'lineweb-blocks' ); ?></li></ul>
				</article>
					<article id="pros-cons" class="lineweb-suite-admin__detail">
					<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Evaluation', 'lineweb-blocks' ); ?></p>
					<h3><?php esc_html_e( 'Pros & Cons', 'lineweb-blocks' ); ?></h3>
					<p><?php esc_html_e( 'A balanced review summary that keeps advantages, limitations, best-fit context, and the verdict visible.', 'lineweb-blocks' ); ?></p>
						<ul><li><?php esc_html_e( 'Reorderable advantages and considerations', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Optional verdict and best-fit summary', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'No rating, review schema, or ranking promise', 'lineweb-blocks' ); ?></li></ul>
					</article>
					<article id="process-timeline" class="lineweb-suite-admin__detail">
						<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Process', 'lineweb-blocks' ); ?></p>
						<h3><?php esc_html_e( 'Process Timeline', 'lineweb-blocks' ); ?></h3>
						<p><?php esc_html_e( 'A semantic ordered timeline for service processes, project milestones, roadmaps, onboarding, or company history.', 'lineweb-blocks' ); ?></p>
						<ul><li><?php esc_html_e( 'One to twelve reorderable milestones', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Complete, current, and upcoming states', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Optional links and two presentation styles', 'lineweb-blocks' ); ?></li></ul>
					</article>
					<article id="before-after" class="lineweb-suite-admin__detail">
						<p class="lineweb-suite-admin__detail-label"><?php esc_html_e( 'Visual proof', 'lineweb-blocks' ); ?></p>
						<h3><?php esc_html_e( 'Before & After Image', 'lineweb-blocks' ); ?></h3>
						<p><?php esc_html_e( 'An image comparison for renovations, design work, restoration, treatment progress, or any honest visual transformation.', 'lineweb-blocks' ); ?></p>
						<ul><li><?php esc_html_e( 'Native Media Library selection and useful alt text', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Mouse, touch, and keyboard reveal control', 'lineweb-blocks' ); ?></li><li><?php esc_html_e( 'Responsive fixed aspect ratios without layout shift', 'lineweb-blocks' ); ?></li></ul>
					</article>
			</div>
		</section>

		<section id="settings" class="lineweb-suite-admin__section" aria-labelledby="lineweb-blocks-workflow-title">
			<div class="lineweb-suite-admin__section-heading">
				<h2 id="lineweb-blocks-workflow-title"><?php esc_html_e( 'Start in the editor', 'lineweb-blocks' ); ?></h2>
				<p><?php esc_html_e( 'There are no global settings to maintain. Each block keeps its content and presentation controls beside the page where it is used.', 'lineweb-blocks' ); ?></p>
			</div>
			<div class="lineweb-suite-admin__workflow">
				<div class="lineweb-suite-admin__step"><span>01</span><strong><?php esc_html_e( 'Open your content', 'lineweb-blocks' ); ?></strong><p><?php esc_html_e( 'Create a page or edit an existing post.', 'lineweb-blocks' ); ?></p></div>
				<div class="lineweb-suite-admin__step"><span>02</span><strong><?php esc_html_e( 'Insert Lineweb', 'lineweb-blocks' ); ?></strong><p><?php esc_html_e( 'Open the block inserter and choose the Lineweb Suite category.', 'lineweb-blocks' ); ?></p></div>
				<div class="lineweb-suite-admin__step"><span>03</span><strong><?php esc_html_e( 'Configure and publish', 'lineweb-blocks' ); ?></strong><p><?php esc_html_e( 'Use the block sidebar, preview the page, and publish when ready.', 'lineweb-blocks' ); ?></p></div>
			</div>
			<div class="lineweb-suite-admin__detail-actions">
				<a class="lineweb-suite-admin__button lineweb-suite-admin__button--ink" href="<?php echo esc_url( admin_url( 'post-new.php?post_type=page' ) ); ?>"><?php esc_html_e( 'Add new page', 'lineweb-blocks' ); ?></a>
				<a class="lineweb-suite-admin__button lineweb-suite-admin__button--ink" href="<?php echo esc_url( admin_url( 'post-new.php' ) ); ?>"><?php esc_html_e( 'Add new post', 'lineweb-blocks' ); ?></a>
				<a class="lineweb-suite-admin__button lineweb-suite-admin__button--ink" href="<?php echo esc_url( admin_url( 'edit.php?post_type=page' ) ); ?>"><?php esc_html_e( 'View all pages', 'lineweb-blocks' ); ?></a>
			</div>
		</section>

		<footer class="lineweb-suite-admin__section lineweb-suite-admin__support">
			<div class="lineweb-suite-admin__support-brand">
				<img src="<?php echo esc_url( LINEWEB_BLOCKS_URL . 'assets/lineweb-logo.png' ); ?>" alt="" />
			</div>
			<div class="lineweb-suite-admin__support-copy"><h2><?php esc_html_e( 'Built by Lineweb', 'lineweb-blocks' ); ?></h2><p><?php esc_html_e( 'Custom websites, software, and practical automation · Thessaloniki, Greece', 'lineweb-blocks' ); ?></p></div>
			<div class="lineweb-suite-admin__support-links">
				<a href="https://lineweb.gr/" target="_blank" rel="noopener noreferrer">lineweb.gr <span aria-hidden="true">↗</span></a>
				<a href="mailto:info@lineweb.gr">info@lineweb.gr</a>
			</div>
		</footer>
	</div>
	<?php
}
