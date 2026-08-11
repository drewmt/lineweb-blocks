<?php
defined( 'ABSPATH' ) || exit;
// This file is generated. Do not modify it manually.
return array(
	'before-after' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/before-after',
		'version' => '0.7.0',
		'title' => 'Before & After Image',
		'category' => 'lineweb',
		'icon' => 'images-alt2',
		'description' => 'Compare two Media Library images with an accessible touch and keyboard slider.',
		'keywords' => array(
			'before',
			'after',
			'image',
			'comparison',
			'slider'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'beforeId' => array(
				'type' => 'number',
				'default' => 0
			),
			'beforeUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'beforeAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'afterId' => array(
				'type' => 'number',
				'default' => 0
			),
			'afterUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'afterAlt' => array(
				'type' => 'string',
				'default' => ''
			),
			'beforeLabel' => array(
				'type' => 'string',
				'default' => 'Before'
			),
			'afterLabel' => array(
				'type' => 'string',
				'default' => 'After'
			),
			'position' => array(
				'type' => 'number',
				'default' => 50
			),
			'aspectRatio' => array(
				'type' => 'string',
				'enum' => array(
					'16-9',
					'4-3',
					'square'
				),
				'default' => '16-9'
			),
			'caption' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'framed',
				'label' => 'Framed',
				'isDefault' => true
			),
			array(
				'name' => 'edge-to-edge',
				'label' => 'Edge to edge'
			)
		),
		'example' => array(
			'viewportWidth' => 1100
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'render' => 'file:./render.php'
	),
	'checklist-group' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/checklist-group',
		'version' => '0.5.0',
		'title' => 'Checklist Group',
		'category' => 'lineweb',
		'icon' => 'category',
		'description' => 'A labelled group of readiness checklist items.',
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/readiness-checklist'
		),
		'usesContext' => array(
			'lineweb-checklist/headingLevel'
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'Checklist group'
			)
		),
		'allowedBlocks' => array(
			'lineweb/checklist-item'
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'checklist-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/checklist-item',
		'version' => '0.5.0',
		'title' => 'Checklist Item',
		'category' => 'lineweb',
		'icon' => 'yes',
		'description' => 'One required or optional readiness item.',
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/checklist-group'
		),
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => 'Readiness item'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Explain what must be confirmed.'
			),
			'required' => array(
				'type' => 'boolean',
				'default' => true
			),
			'defaultChecked' => array(
				'type' => 'boolean',
				'default' => false
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'cost-estimator' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/cost-estimator',
		'version' => '0.5.0',
		'title' => 'Cost Estimator',
		'category' => 'lineweb',
		'icon' => 'calculator',
		'description' => 'An interactive fixed-or-range cost estimate with optional line items and no data submission.',
		'keywords' => array(
			'cost',
			'estimate',
			'calculator',
			'quote'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Build an estimate'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Understand the likely cost range'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Select the optional items that apply. This estimate is not a quote or tax calculation.'
			),
			'currencySymbol' => array(
				'type' => 'string',
				'default' => '€'
			),
			'currencyPosition' => array(
				'type' => 'string',
				'enum' => array(
					'before',
					'after'
				),
				'default' => 'before'
			),
			'minimumLabel' => array(
				'type' => 'string',
				'default' => 'Estimated total'
			),
			'disclaimer' => array(
				'type' => 'string',
				'default' => 'Illustrative estimate only. Final scope, taxes and third-party costs require written confirmation.'
			),
			'ctaLabel' => array(
				'type' => 'string',
				'default' => ''
			),
			'ctaUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#b5472c'
			)
		),
		'providesContext' => array(
			'lineweb-cost/currencySymbol' => 'currencySymbol',
			'lineweb-cost/currencyPosition' => 'currencyPosition',
			'lineweb-cost/headingLevel' => 'headingLevel'
		),
		'allowedBlocks' => array(
			'lineweb/cost-item'
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'cost-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/cost-item',
		'version' => '0.5.0',
		'title' => 'Cost Item',
		'category' => 'lineweb',
		'icon' => 'money-alt',
		'description' => 'One required or optional line in a Lineweb Cost Estimator.',
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/cost-estimator'
		),
		'usesContext' => array(
			'lineweb-cost/currencySymbol',
			'lineweb-cost/currencyPosition',
			'lineweb-cost/headingLevel'
		),
		'attributes' => array(
			'label' => array(
				'type' => 'string',
				'default' => 'Cost item'
			),
			'note' => array(
				'type' => 'string',
				'default' => 'Explain what this item includes.'
			),
			'optional' => array(
				'type' => 'boolean',
				'default' => false
			),
			'enabled' => array(
				'type' => 'boolean',
				'default' => true
			),
			'quantity' => array(
				'type' => 'number',
				'default' => 1
			),
			'minCost' => array(
				'type' => 'number',
				'default' => 100
			),
			'maxCost' => array(
				'type' => 'number',
				'default' => 100
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'data-table' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/data-table',
		'version' => '0.6.0',
		'title' => 'Data Table',
		'category' => 'lineweb',
		'icon' => 'editor-table',
		'description' => 'A searchable, sortable, responsive data table with safe CSV or spreadsheet paste.',
		'keywords' => array(
			'table',
			'data',
			'csv',
			'spreadsheet',
			'sortable'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Structured information'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Find the detail you need'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Search the table or sort a column to compare the available information.'
			),
			'caption' => array(
				'type' => 'string',
				'default' => 'Service delivery overview'
			),
			'showCaption' => array(
				'type' => 'boolean',
				'default' => true
			),
			'columns' => array(
				'type' => 'array',
				'default' => array(
					'Service',
					'Owner',
					'Status'
				)
			),
			'rows' => array(
				'type' => 'array',
				'default' => array(
					array(
						'Discovery',
						'Project lead',
						'Ready'
					),
					array(
						'Content preparation',
						'Content team',
						'In progress'
					),
					array(
						'Quality review',
						'Reviewer',
						'Planned'
					)
				)
			),
			'showSearch' => array(
				'type' => 'boolean',
				'default' => true
			),
			'searchLabel' => array(
				'type' => 'string',
				'default' => 'Search this table'
			),
			'enableSorting' => array(
				'type' => 'boolean',
				'default' => true
			),
			'stickyHeader' => array(
				'type' => 'boolean',
				'default' => true
			),
			'mobileMode' => array(
				'type' => 'string',
				'enum' => array(
					'scroll',
					'cards'
				),
				'default' => 'cards'
			),
			'noResultsLabel' => array(
				'type' => 'string',
				'default' => 'No rows match your search.'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#26547c'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1200
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'decision-matrix' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/decision-matrix',
		'version' => '0.4.0',
		'title' => 'Decision Matrix',
		'category' => 'lineweb',
		'icon' => 'editor-table',
		'description' => 'A semantic two-to-five-option comparison with an accessible differences-only filter.',
		'keywords' => array(
			'comparison',
			'matrix',
			'features',
			'decision'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Compare with context'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Make the differences easy to see'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Compare the details that change the decision, then hide everything the options have in common.'
			),
			'optionOneLabel' => array(
				'type' => 'string',
				'default' => 'Starter'
			),
			'optionTwoLabel' => array(
				'type' => 'string',
				'default' => 'Growth'
			),
			'optionThreeLabel' => array(
				'type' => 'string',
				'default' => 'Scale'
			),
			'optionLabels' => array(
				'type' => 'array',
				'default' => array(

				)
			),
			'featuredOptionIndex' => array(
				'type' => 'number',
				'default' => -1
			),
			'featuredOption' => array(
				'type' => 'string',
				'enum' => array(
					'none',
					'one',
					'two',
					'three'
				),
				'default' => 'two'
			),
			'enableDifferenceFilter' => array(
				'type' => 'boolean',
				'default' => true
			),
			'filterLabel' => array(
				'type' => 'string',
				'default' => 'Show differences only'
			),
			'rows' => array(
				'type' => 'array',
				'default' => array(
					array(
						'id' => 'best-for',
						'feature' => 'Best for',
						'values' => array(
							'Focused teams',
							'Growing teams',
							'Complex organizations'
						)
					),
					array(
						'id' => 'workspaces',
						'feature' => 'Workspaces',
						'values' => array(
							'One',
							'Unlimited',
							'Custom'
						)
					),
					array(
						'id' => 'reporting',
						'feature' => 'Reporting',
						'values' => array(
							'Core',
							'Advanced',
							'Tailored'
						)
					),
					array(
						'id' => 'security',
						'feature' => 'Security baseline',
						'values' => array(
							'Included',
							'Included',
							'Included'
						)
					),
					array(
						'id' => 'support',
						'feature' => 'Support',
						'values' => array(
							'Email',
							'Priority',
							'Dedicated'
						)
					)
				)
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#26547c'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1200
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'evidence-board' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/evidence-board',
		'version' => '0.2.0',
		'title' => 'Evidence Board',
		'category' => 'lineweb',
		'icon' => 'yes-alt',
		'description' => 'A source-aware board for verified outcomes, methods, and review dates.',
		'keywords' => array(
			'evidence',
			'proof',
			'results',
			'source'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Proof, not promises'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Show what supports the claim'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Pair every important result with context, methodology, and a source readers can evaluate.'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#704264'
			)
		),
		'providesContext' => array(
			'lineweb-evidence/headingLevel' => 'headingLevel'
		),
		'allowedBlocks' => array(
			'lineweb/evidence-item'
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true,
				'blockGap' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1200
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'evidence-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/evidence-item',
		'version' => '0.2.0',
		'title' => 'Evidence Item',
		'category' => 'lineweb',
		'icon' => 'yes-alt',
		'description' => 'One evidence card with context, source, and review date.',
		'keywords' => array(
			'evidence',
			'source',
			'result'
		),
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/evidence-board'
		),
		'usesContext' => array(
			'lineweb-evidence/headingLevel'
		),
		'attributes' => array(
			'kicker' => array(
				'type' => 'string',
				'default' => 'Evidence'
			),
			'value' => array(
				'type' => 'string',
				'default' => 'Add result'
			),
			'statement' => array(
				'type' => 'string',
				'default' => 'Explain what this evidence demonstrates and how it should be interpreted.'
			),
			'sourceLabel' => array(
				'type' => 'string',
				'default' => 'Add source'
			),
			'sourceUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'reviewedDate' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'render' => 'file:./render.php'
	),
	'pricing-plan' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/pricing-plan',
		'version' => '0.4.0',
		'title' => 'Pricing Plan',
		'category' => 'lineweb',
		'icon' => 'index-card',
		'description' => 'A single plan card for the Lineweb Pricing Table block.',
		'keywords' => array(
			'plan',
			'price',
			'tier'
		),
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/pricing-table'
		),
		'usesContext' => array(
			'lineweb-pricing/billingCycle',
			'lineweb-pricing/billingMode',
			'lineweb-pricing/headingLevel',
			'lineweb-pricing/currencySymbol',
			'lineweb-pricing/currencyPosition',
			'lineweb-pricing/monthlySuffix',
			'lineweb-pricing/annualSuffix',
			'lineweb-pricing/singleSuffix'
		),
		'attributes' => array(
			'name' => array(
				'type' => 'string',
				'default' => 'Plan name'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'A concise description of who this plan is for.'
			),
			'monthlyPrice' => array(
				'type' => 'string',
				'default' => '29'
			),
			'annualPrice' => array(
				'type' => 'string',
				'default' => '290'
			),
			'featured' => array(
				'type' => 'boolean',
				'default' => false
			),
			'featuredLabel' => array(
				'type' => 'string',
				'default' => 'Recommended'
			),
			'ctaLabel' => array(
				'type' => 'string',
				'default' => ''
			),
			'monthlyUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'annualUrl' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'render' => 'file:./render.php'
	),
	'pricing-table' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/pricing-table',
		'version' => '0.4.0',
		'title' => 'Pricing Table',
		'category' => 'lineweb',
		'icon' => 'chart-bar',
		'description' => 'A polished, accessible pricing comparison with a monthly and annual billing switch.',
		'keywords' => array(
			'pricing',
			'plans',
			'comparison'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Built for clearer decisions'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Pricing that grows with you'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Compare plans without opening another page. Switch billing periods and keep every detail in view.'
			),
			'billingCycle' => array(
				'type' => 'string',
				'enum' => array(
					'monthly',
					'annual'
				),
				'default' => 'monthly'
			),
			'billingMode' => array(
				'type' => 'string',
				'enum' => array(
					'single',
					'monthly-annual'
				),
				'default' => 'monthly-annual'
			),
			'monthlyLabel' => array(
				'type' => 'string',
				'default' => 'Monthly'
			),
			'annualLabel' => array(
				'type' => 'string',
				'default' => 'Annual'
			),
			'annualNote' => array(
				'type' => 'string',
				'default' => 'Save with annual billing'
			),
			'currencySymbol' => array(
				'type' => 'string',
				'default' => '€'
			),
			'currencyPosition' => array(
				'type' => 'string',
				'enum' => array(
					'before',
					'after'
				),
				'default' => 'before'
			),
			'monthlySuffix' => array(
				'type' => 'string',
				'default' => '/ month'
			),
			'annualSuffix' => array(
				'type' => 'string',
				'default' => '/ year'
			),
			'singleSuffix' => array(
				'type' => 'string',
				'default' => 'one time'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#b5472c'
			)
		),
		'providesContext' => array(
			'lineweb-pricing/billingCycle' => 'billingCycle',
			'lineweb-pricing/billingMode' => 'billingMode',
			'lineweb-pricing/headingLevel' => 'headingLevel',
			'lineweb-pricing/currencySymbol' => 'currencySymbol',
			'lineweb-pricing/currencyPosition' => 'currencyPosition',
			'lineweb-pricing/monthlySuffix' => 'monthlySuffix',
			'lineweb-pricing/annualSuffix' => 'annualSuffix',
			'lineweb-pricing/singleSuffix' => 'singleSuffix'
		),
		'allowedBlocks' => array(
			'lineweb/pricing-plan'
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'color' => array(
				'background' => true,
				'text' => true
			),
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true,
				'blockGap' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1200
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'process-timeline' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/process-timeline',
		'version' => '0.7.0',
		'title' => 'Process Timeline',
		'category' => 'lineweb',
		'icon' => 'editor-ol',
		'description' => 'Present a process, roadmap, or company history as a clear, reorderable timeline.',
		'keywords' => array(
			'timeline',
			'process',
			'steps',
			'roadmap',
			'history'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'How it works'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'A clear path from start to finish'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Show readers what happens, in which order, and what they can expect at every stage.'
			),
			'showStatus' => array(
				'type' => 'boolean',
				'default' => true
			),
			'items' => array(
				'type' => 'array',
				'default' => array(
					array(
						'meta' => 'Step 1',
						'title' => 'Discovery',
						'description' => 'Define the goal, constraints, and information needed before work begins.',
						'status' => 'complete',
						'linkLabel' => '',
						'linkUrl' => ''
					),
					array(
						'meta' => 'Step 2',
						'title' => 'Plan',
						'description' => 'Agree the scope, owners, sequence, and expected outcome.',
						'status' => 'current',
						'linkLabel' => '',
						'linkUrl' => ''
					),
					array(
						'meta' => 'Step 3',
						'title' => 'Deliver and review',
						'description' => 'Complete the work, verify the result, and record the next action.',
						'status' => 'upcoming',
						'linkLabel' => '',
						'linkUrl' => ''
					)
				)
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#26547c'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'cards',
				'label' => 'Cards',
				'isDefault' => true
			),
			array(
				'name' => 'minimal',
				'label' => 'Minimal'
			)
		),
		'example' => array(
			'viewportWidth' => 1100
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'pros-cons' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/pros-cons',
		'version' => '0.6.0',
		'title' => 'Pros & Cons',
		'category' => 'lineweb',
		'icon' => 'thumbs-up',
		'description' => 'A balanced pros-and-cons summary with an optional verdict and no fabricated rating schema.',
		'keywords' => array(
			'pros',
			'cons',
			'review',
			'comparison',
			'verdict'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Balanced summary'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'What works well — and what to consider'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Use evidence-based points so readers can judge the trade-offs for themselves.'
			),
			'prosTitle' => array(
				'type' => 'string',
				'default' => 'Advantages'
			),
			'consTitle' => array(
				'type' => 'string',
				'default' => 'Considerations'
			),
			'pros' => array(
				'type' => 'array',
				'default' => array(
					'Clear setup and ownership',
					'Useful without creating an account',
					'Works with the existing publishing workflow'
				)
			),
			'cons' => array(
				'type' => 'array',
				'default' => array(
					'Requires accurate source information',
					'Complex cases may need specialist review'
				)
			),
			'showVerdict' => array(
				'type' => 'boolean',
				'default' => true
			),
			'verdictTitle' => array(
				'type' => 'string',
				'default' => 'Practical verdict'
			),
			'verdict' => array(
				'type' => 'string',
				'default' => 'A strong fit when clarity and maintainability matter more than unnecessary complexity.'
			),
			'bestForLabel' => array(
				'type' => 'string',
				'default' => 'Best for'
			),
			'bestFor' => array(
				'type' => 'string',
				'default' => 'Teams that want a clear, maintainable solution'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#b5472c'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1100
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'readiness-checklist' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/readiness-checklist',
		'version' => '0.5.0',
		'title' => 'Readiness Checklist',
		'category' => 'lineweb',
		'icon' => 'yes-alt',
		'description' => 'A grouped, interactive readiness checklist with local progress and no tracking.',
		'keywords' => array(
			'checklist',
			'readiness',
			'onboarding',
			'requirements'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Prepare with confidence'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Check what is ready before you begin'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Mark each item in your browser. Progress is not stored or submitted.'
			),
			'progressLabel' => array(
				'type' => 'string',
				'default' => 'Readiness progress'
			),
			'completeMessage' => array(
				'type' => 'string',
				'default' => 'All checklist items are complete.'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#23613f'
			)
		),
		'providesContext' => array(
			'lineweb-checklist/headingLevel' => 'headingLevel'
		),
		'allowedBlocks' => array(
			'lineweb/checklist-group'
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'resource-item' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/resource-item',
		'version' => '0.6.0',
		'title' => 'Resource Item',
		'category' => 'lineweb',
		'icon' => 'media-document',
		'description' => 'One categorized resource inside a Lineweb Resource Library.',
		'textdomain' => 'lineweb-blocks',
		'parent' => array(
			'lineweb/resource-library'
		),
		'usesContext' => array(
			'lineweb-resource/headingLevel'
		),
		'attributes' => array(
			'title' => array(
				'type' => 'string',
				'default' => 'Resource title'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Explain what this resource contains and who it helps.'
			),
			'category' => array(
				'type' => 'string',
				'default' => 'Guides'
			),
			'format' => array(
				'type' => 'string',
				'default' => 'Web page'
			),
			'updatedDate' => array(
				'type' => 'string',
				'default' => ''
			),
			'url' => array(
				'type' => 'string',
				'default' => ''
			),
			'linkLabel' => array(
				'type' => 'string',
				'default' => 'Open resource'
			)
		),
		'supports' => array(
			'html' => false,
			'reusable' => false
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php'
	),
	'resource-library' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/resource-library',
		'version' => '0.6.0',
		'title' => 'Resource Library',
		'category' => 'lineweb',
		'icon' => 'open-folder',
		'description' => 'A searchable, category-filtered library for guides, downloads, links, and policies.',
		'keywords' => array(
			'resources',
			'library',
			'downloads',
			'filter',
			'directory'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Useful resources'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Find the right resource faster'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Search by topic or choose a category. Every resource stays on this page until you decide to open it.'
			),
			'showSearch' => array(
				'type' => 'boolean',
				'default' => true
			),
			'searchLabel' => array(
				'type' => 'string',
				'default' => 'Search resources'
			),
			'allLabel' => array(
				'type' => 'string',
				'default' => 'All resources'
			),
			'emptyLabel' => array(
				'type' => 'string',
				'default' => 'No resources match these filters.'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#704264'
			)
		),
		'providesContext' => array(
			'lineweb-resource/headingLevel' => 'headingLevel'
		),
		'allowedBlocks' => array(
			'lineweb/resource-item'
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	),
	'roi-calculator' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'lineweb/roi-calculator',
		'version' => '0.4.0',
		'title' => 'ROI Calculator',
		'category' => 'lineweb',
		'icon' => 'chart-line',
		'description' => 'An accessible return-on-investment estimator with editable assumptions and instant results.',
		'keywords' => array(
			'roi',
			'calculator',
			'value',
			'return'
		),
		'textdomain' => 'lineweb-blocks',
		'attributes' => array(
			'eyebrow' => array(
				'type' => 'string',
				'default' => 'Model the value'
			),
			'heading' => array(
				'type' => 'string',
				'default' => 'Estimate the return before you decide'
			),
			'headingLevel' => array(
				'type' => 'number',
				'enum' => array(
					2,
					3,
					4,
					5
				),
				'default' => 2
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Change the assumptions to model cost, value, net return, and estimated payback over time.'
			),
			'monthlyCost' => array(
				'type' => 'number',
				'default' => 2500
			),
			'monthlyValue' => array(
				'type' => 'number',
				'default' => 4200
			),
			'setupCost' => array(
				'type' => 'number',
				'default' => 3000
			),
			'months' => array(
				'type' => 'number',
				'default' => 12
			),
			'currencySymbol' => array(
				'type' => 'string',
				'default' => '€'
			),
			'currencyPosition' => array(
				'type' => 'string',
				'enum' => array(
					'before',
					'after'
				),
				'default' => 'before'
			),
			'monthlyCostLabel' => array(
				'type' => 'string',
				'default' => 'Monthly cost'
			),
			'monthlyValueLabel' => array(
				'type' => 'string',
				'default' => 'Monthly value created'
			),
			'setupCostLabel' => array(
				'type' => 'string',
				'default' => 'One-time cost'
			),
			'monthsInputLabel' => array(
				'type' => 'string',
				'default' => 'Time horizon in months'
			),
			'roiResultLabel' => array(
				'type' => 'string',
				'default' => 'Estimated ROI'
			),
			'totalCostLabel' => array(
				'type' => 'string',
				'default' => 'Total investment'
			),
			'netReturnLabel' => array(
				'type' => 'string',
				'default' => 'Net return'
			),
			'paybackLabel' => array(
				'type' => 'string',
				'default' => 'Estimated payback'
			),
			'disclaimer' => array(
				'type' => 'string',
				'default' => 'Illustrative estimate only. Validate assumptions against your actual costs, attribution, and measurement period.'
			),
			'accentColor' => array(
				'type' => 'string',
				'enum' => array(
					'#b5472c',
					'#26547c',
					'#23613f',
					'#704264'
				),
				'default' => '#23613f'
			)
		),
		'supports' => array(
			'align' => array(
				'wide',
				'full'
			),
			'anchor' => true,
			'html' => false,
			'interactivity' => true,
			'spacing' => array(
				'margin' => true,
				'padding' => true
			)
		),
		'styles' => array(
			array(
				'name' => 'paper',
				'label' => 'Paper',
				'isDefault' => true
			),
			array(
				'name' => 'midnight',
				'label' => 'Midnight'
			)
		),
		'example' => array(
			'viewportWidth' => 1200
		),
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScriptModule' => 'file:./view.js'
	)
);
