import { getContext, store } from '@wordpress/interactivity';

type PricingContext = {
	billingCycle: 'single' | 'monthly' | 'annual';
	monthlyDisplay?: string;
	annualDisplay?: string;
	monthlyUrl?: string;
	annualUrl?: string;
	monthlySuffix: string;
	annualSuffix: string;
	singleSuffix: string;
};

const storeDefinition = {
	state: {
		get isMonthly(): boolean {
			return getContext< PricingContext >().billingCycle === 'monthly';
		},
		get isAnnual(): boolean {
			return getContext< PricingContext >().billingCycle === 'annual';
		},
		get currentPrice(): string {
			const context = getContext< PricingContext >();
			return context.billingCycle === 'annual'
				? context.annualDisplay || ''
				: context.monthlyDisplay || '';
		},
		get currentSuffix(): string {
			const context = getContext< PricingContext >();
			if ( context.billingCycle === 'annual' ) {
				return context.annualSuffix;
			}
			return context.billingCycle === 'single'
				? context.singleSuffix
				: context.monthlySuffix;
		},
		get currentUrl(): string {
			const context = getContext< PricingContext >();
			return context.billingCycle === 'annual'
				? context.annualUrl || ''
				: context.monthlyUrl || '';
		},
	},
	actions: {
		showMonthly() {
			getContext< PricingContext >().billingCycle = 'monthly';
		},
		showAnnual() {
			getContext< PricingContext >().billingCycle = 'annual';
		},
	},
};

store( 'linewebPricing', storeDefinition );
