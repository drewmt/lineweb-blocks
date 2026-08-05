import { getContext, store } from '@wordpress/interactivity';

import {
	calculateRoi,
	clampNumber,
	formatAmount,
	formatPayback,
	formatPercent,
} from '../shared/roi';

type RoiContext = {
	monthlyCost: number;
	monthlyValue: number;
	setupCost: number;
	months: number;
	currencySymbol: string;
	currencyPosition: 'before' | 'after';
	notReached: string;
	monthsLabel: string;
};

const getResults = () => {
	const context = getContext< RoiContext >();
	return calculateRoi(
		context.monthlyCost,
		context.monthlyValue,
		context.setupCost,
		context.months
	);
};

const locale = document.documentElement.lang || 'en-US';

store( 'linewebRoi', {
	state: {
		get roiText() {
			return formatPercent( getResults().roi, locale );
		},
		get totalCostText() {
			const context = getContext< RoiContext >();
			return formatAmount(
				getResults().totalCost,
				context.currencySymbol,
				context.currencyPosition,
				locale
			);
		},
		get netReturnText() {
			const context = getContext< RoiContext >();
			return formatAmount(
				getResults().netReturn,
				context.currencySymbol,
				context.currencyPosition,
				locale
			);
		},
		get paybackText() {
			const context = getContext< RoiContext >();
			const payback = formatPayback(
				getResults().paybackMonths,
				context.notReached,
				locale
			);

			return payback === context.notReached
				? payback
				: `${ payback } ${ context.monthsLabel }`;
		},
		get isNegative() {
			return getResults().netReturn < 0;
		},
	},
	actions: {
		updateMonthlyCost: ( event: Event ) => {
			const context = getContext< RoiContext >();
			context.monthlyCost = clampNumber(
				( event.target as HTMLInputElement ).value,
				0,
				100000000,
				context.monthlyCost
			);
		},
		updateMonthlyValue: ( event: Event ) => {
			const context = getContext< RoiContext >();
			context.monthlyValue = clampNumber(
				( event.target as HTMLInputElement ).value,
				0,
				100000000,
				context.monthlyValue
			);
		},
		updateSetupCost: ( event: Event ) => {
			const context = getContext< RoiContext >();
			context.setupCost = clampNumber(
				( event.target as HTMLInputElement ).value,
				0,
				100000000,
				context.setupCost
			);
		},
		updateMonths: ( event: Event ) => {
			const context = getContext< RoiContext >();
			context.months = clampNumber(
				( event.target as HTMLInputElement ).value,
				1,
				120,
				context.months
			);
		},
	},
} );
