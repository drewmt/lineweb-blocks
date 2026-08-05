import { getContext, store } from '@wordpress/interactivity';

type MatrixContext = {
	differencesOnly: boolean;
	rowDifferent?: boolean;
	allLabel: string;
	differencesLabel: string;
};

store( 'linewebMatrix', {
	state: {
		get isDifferencesOnly() {
			return getContext< MatrixContext >().differencesOnly;
		},
		get filterStatus() {
			const context = getContext< MatrixContext >();
			return context.differencesOnly
				? context.differencesLabel
				: context.allLabel;
		},
		get rowDisplay() {
			const context = getContext< MatrixContext >();
			return context.differencesOnly && ! context.rowDifferent
				? 'none'
				: false;
		},
	},
	actions: {
		toggleDifferences: () => {
			const context = getContext< MatrixContext >();
			context.differencesOnly = ! context.differencesOnly;
		},
	},
} );
