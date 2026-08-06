import path from 'node:path';

import { defineConfig } from '@playwright/test';

const baseURL = process.env.WP_BASE_URL || 'http://localhost:8888';
const artifactsPath =
	process.env.WP_ARTIFACTS_PATH || path.join( process.cwd(), 'artifacts' );

export default defineConfig( {
	testDir: './rtl-specs',
	outputDir: path.join( artifactsPath, 'rtl-test-results' ),
	fullyParallel: false,
	workers: 1,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	timeout: 60_000,
	use: {
		baseURL,
		headless: true,
		trace: 'on-first-retry',
		viewport: { width: 375, height: 812 },
	},
} );
