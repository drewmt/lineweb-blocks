<?php
/**
 * Plugin Name:       Lineweb Blocks Suite
 * Description:       Practical tables, timelines, image comparisons, resources, pricing, calculators, and checklists for Gutenberg.
 * Version:           0.7.1
 * Requires at least: 6.9
 * Requires PHP:      8.3
 * Author:            Lineweb
 * Author URI:        https://lineweb.gr/
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       lineweb-blocks
 *
 * @package           Lineweb_Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'LINEWEB_BLOCKS_VERSION', '0.7.1' );
define( 'LINEWEB_BLOCKS_FILE', __FILE__ );
define( 'LINEWEB_BLOCKS_DIR', __DIR__ );
define( 'LINEWEB_BLOCKS_URL', plugin_dir_url( __FILE__ ) );

require_once __DIR__ . '/includes/block-helpers.php';
require_once __DIR__ . '/includes/admin-page.php';
require_once __DIR__ . '/includes/patterns.php';

/** Load bundled translations for direct ZIP installations. */
function lineweb_blocks_load_textdomain() {
	load_plugin_textdomain( 'lineweb-blocks', false, dirname( plugin_basename( __FILE__ ) ) . '/languages' );
}
add_action( 'init', 'lineweb_blocks_load_textdomain', 1 );

/**
 * Add one focused inserter category for the editor-visible suite blocks.
 *
 * @param array $categories Existing block categories.
 * @return array
 */
function lineweb_blocks_category( $categories ) {
	foreach ( $categories as $category ) {
		if ( isset( $category['slug'] ) && 'lineweb' === $category['slug'] ) {
			return $categories;
		}
	}

	array_unshift(
		$categories,
		array(
			'slug'  => 'lineweb',
			'title' => __( 'Lineweb Suite', 'lineweb-blocks' ),
		)
	);

	return $categories;
}
add_filter( 'block_categories_all', 'lineweb_blocks_category' );

/**
 * Register all compiled blocks and their assets from the shared manifest.
 */
function lineweb_blocks_init() {
	wp_register_block_types_from_metadata_collection( __DIR__ . '/build', __DIR__ . '/build/blocks-manifest.php' );
}
add_action( 'init', 'lineweb_blocks_init' );
