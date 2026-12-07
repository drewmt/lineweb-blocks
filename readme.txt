=== Lineweb Blocks Suite ===
Contributors: lineweb
Tags: blocks, timeline, before after, data table, comparison
Requires at least: 6.9
Tested up to: 7.0
Requires PHP: 8.3
Stable tag: 0.7.1
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Practical Gutenberg blocks for timelines, image comparisons, data tables, resources, pricing, calculators, and checklists.

== Description ==

Lineweb Blocks Suite adds eleven focused systems to the native WordPress editor without introducing a separate page-builder workflow:

* Pricing Table: single-price or monthly/annual plans, mathematically derived savings, feature lists, and calls to action.
* ROI Calculator: presets and custom labels around transparent cost, net return, ROI, and payback calculations.
* Decision Matrix: two to five reorderable options, safe CSV/TSV paste, and a differences-only filter.
* Evidence Board: source-aware cards with editor warnings for missing, invalid, or stale evidence.
* Cost Estimator: required or optional fixed/range line items, quantities, totals, reset, disclaimer, and optional CTA.
* Readiness Checklist: grouped required or optional steps with local progress and reset controls.
* Data Table: safe CSV/TSV/semicolon paste, search, natural sorting, sticky headers, and responsive mobile modes.
* Resource Library: guides, downloads, policies, templates, and links with local search and category filters.
* Pros & Cons: a balanced summary with reorderable points, best-fit context, and an optional verdict without ratings or review schema.
* Process Timeline: one to twelve reorderable milestones for processes, roadmaps, onboarding, project stages, or company history.
* Before & After Image: two Media Library images with a responsive mouse, touch, and keyboard reveal control.

The plugin is designed for real editorial work:

* Edit content directly on the canvas and use native block controls.
* Choose Paper or Midnight styles and curated accents.
* Keep the public view fast with server-rendered HTML and small WordPress Interactivity API modules.
* Preserve semantic headings, articles, tables, lists, citations, pressed states, focus styles, reduced-motion preferences, and mobile touch targets.
* Load assets per block, only where the block is present.
* Avoid visitor tracking, external runtime services, and personal-data collection.
* Use the included English or Greek interface translations.

The included prices, assumptions, copy, evidence, sources, and links are instructional examples only. Site owners remain responsible for offer accuracy, billing terms, taxes, legal disclosures, and the truth of published claims.

== Installation ==

1. Upload the `lineweb-blocks` folder to `/wp-content/plugins/`, or install the release ZIP from Plugins > Add New > Upload Plugin.
2. Activate Lineweb Blocks Suite.
3. Open the new Lineweb Blocks admin page for the feature guide and quick actions.
4. Open the Lineweb Suite category in the block inserter.
5. Insert a block and replace every instructional value before publishing.

The blocks work in posts, pages, and other content types that expose the native block editor. The plugin does not enable the block editor for a content type that has disabled it.

== Frequently Asked Questions ==

= Does the plugin send calculator data anywhere? =

No. ROI assumptions are calculated in the browser and are not submitted, stored, tracked, or sent to an external service.

= Does the billing switch or matrix filter reload the page? =

No. Small WordPress Interactivity API modules update the relevant output and accessible state in place.

= Are table searches or resource filters sent to a server? =

No. Search, sorting, and category filtering happen only in the visitor's browser. The plugin does not submit or persist those values.

= Can editors add or reorder nested cards? =

Yes. Pricing Plans and Evidence Items use native nested block controls, so editors can add, remove, duplicate, and reorder them inside their parent block.

= Does this depend on a page builder? =

No. It uses the native WordPress block editor and Core blocks where portability matters.

= Does the plugin process payments or publish schema? =

No. It presents content and calculations only. Checkout, tax, lead handling, analytics, and claim-specific structured data remain the responsibility of the connected site systems.

== Privacy ==

The plugin does not create an account, set tracking cookies, send telemetry, submit calculator values, or store checklist progress. Interactive values stay in the visitor's browser and reset with the page or the provided reset control.

== Accessibility and Performance ==

Public output is semantic, server-rendered HTML. Focused WordPress Interactivity API modules handle only the controls that need live updates. The blocks include focus styling, reduced-motion handling, mobile touch targets, live states, and responsive table behavior.

The active theme and surrounding content can still affect contrast, typography, headings, and keyboard behavior. Preview and test the complete page before publication.

== Screenshots ==

1. The Lineweb Blocks Suite administration hub with feature navigation, plugin status, and a direct editor action.
2. Pricing Table on a narrow screen with annual billing selected and mathematically calculated savings.
3. ROI Calculator with editable cost, value, one-time cost, and time-horizon assumptions.
4. Decision Matrix with a responsive comparison table and differences-only control.
5. Evidence Board with structured outcome and method prompts ready for source and review details.
6. Cost Estimator with required and optional items, fixed/range values, live total, and reset control.
7. Readiness Checklist with grouped tasks, local progress, and reset control.
8. Data Table, Resource Library, and Pros & Cons blocks on a practical desktop content page.
9. Data Table stacked cards and Resource Library filters on a 375px mobile content page.
10. Process Timeline milestones followed by a keyboard-accessible Before & After Image comparison on desktop.
11. Process Timeline and Before & After Image comparison in a touch-friendly 375px mobile layout.

== Support and Security ==

Support covers reproducible plugin defects on the WordPress and PHP versions declared above. Before reporting an issue, reproduce it with a default block or classic theme and rule out unrelated browser-console errors.

Report suspected vulnerabilities privately through https://lineweb.gr/contact/ and include the plugin name, affected version, reproduction steps, and impact. Do not post credentials, customer data, or a production database export.

== Changelog ==

= 0.7.1 =

* Refresh development and packaging tooling, rebuild assets, and use modern CSS clipping to preserve visually hidden mobile table headings.

= 0.7.0 =

* Added Process Timeline with reorderable milestones, status states, optional links, semantic ordered markup, and responsive styles.
* Added Before & After Image with Media Library selection, alt text, captions, fixed aspect ratios, and an accessible reveal slider.
* Added a client-project process pattern and regression coverage for the new blocks.

= 0.6.0 =

* Added Data Table with bounded CSV/TSV/semicolon paste, direct editing, search, natural sorting, sticky headers, and two mobile display modes.
* Added Resource Library with nested resource cards, local search, category filters, format labels, links, and optional updated dates.
* Added Pros & Cons with reorderable balanced points, best-fit context, and an optional verdict without rating or review schema.
* Added three practical starter patterns and editor-to-frontend accessibility coverage for the new blocks.

= 0.5.0 =

* Added Cost Estimator with fixed/range items, quantities, optional selections, transparent totals, reset, disclaimer, and optional CTA.
* Added Readiness Checklist with grouped required/optional steps, progress, reset, and no tracking or persistence.
* Added pricing, business-case, comparison, and evidence-backed case-study patterns.
* Added public CI covering Plugin Check, compatibility, classic/block themes, keyboard focus, reflow, and real RTL rendering.

= 0.4.0 =

* Expanded Decision Matrix to two to five reorderable options with safe CSV/TSV paste and legacy attribute normalization.
* Added Evidence Board source, URL, review-date, and stale-evidence warnings in the editor.
* Added single/monthly/annual Pricing Table modes with savings only when mathematically valid.
* Added ROI labels and practical presets without changing the transparent calculation model.

= 0.3.1 =

* Replaced the mark-only graphic with the official full vertical LineWeb logo lockup.
* Centered the complete logo, status, footer branding, company copy, and links in a symmetrical dark composition.

= 0.3.0 =

* Added a branded Lineweb Blocks admin home with feature navigation, practical destinations, usage guidance, plugin status, and Lineweb contact details.
* Added a one-time welcome redirect after activation and an Explore suite action on the Plugins screen.
* Added locally bundled Lineweb branding with no external admin request.

= 0.2.0 =

* Renamed the product to Lineweb Blocks Suite while keeping existing `lineweb/*` pricing block names compatible.
* Added ROI Calculator with instant ROI and payback output and no data collection.
* Added semantic Decision Matrix with a labelled differences-only filter and pressed-state semantics.
* Added source-aware Evidence Board and nested Evidence Item blocks.
* Added a dedicated Lineweb Suite inserter category and shared visual system.
* Expanded unit and browser coverage across editor, frontend, interaction, and mobile layouts.

= 0.1.0 =

* Initial Pricing Table and nested Pricing Plan block system.
* Monthly and annual price switching with the Interactivity API.
* Paper and Midnight styles.
* Responsive layouts, keyboard-operable controls, and reduced-motion handling.
