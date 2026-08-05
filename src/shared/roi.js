export function clampNumber( value, minimum, maximum, fallback = 0 ) {
	const number = Number( value );

	if ( ! Number.isFinite( number ) ) {
		return fallback;
	}

	return Math.min( maximum, Math.max( minimum, number ) );
}

export function calculateRoi( monthlyCost, monthlyValue, setupCost, months ) {
	const totalCost = monthlyCost * months + setupCost;
	const totalValue = monthlyValue * months;
	const netReturn = totalValue - totalCost;
	const roi = totalCost > 0 ? ( netReturn / totalCost ) * 100 : 0;
	const monthlyNet = monthlyValue - monthlyCost;
	const paybackMonths = monthlyNet > 0 ? setupCost / monthlyNet : null;

	return {
		totalCost,
		totalValue,
		netReturn,
		roi,
		paybackMonths,
	};
}

export function formatAmount(
	amount,
	currency,
	position = 'before',
	locale = 'en-US'
) {
	const absolute = Math.abs( amount );
	const formatted = new Intl.NumberFormat( locale, {
		maximumFractionDigits: 0,
	} ).format( absolute );
	const sign = amount < 0 ? '−' : '';

	if ( ! currency ) {
		return `${ sign }${ formatted }`;
	}

	return position === 'after'
		? `${ sign }${ formatted }\u00a0${ currency }`
		: `${ sign }${ currency }${ formatted }`;
}

export function formatPercent( value, locale = 'en-US' ) {
	return `${ new Intl.NumberFormat( locale, {
		maximumFractionDigits: 1,
	} ).format( value ) }%`;
}

export function formatPayback( value, notReached, locale = 'en-US' ) {
	if ( value === null || ! Number.isFinite( value ) ) {
		return notReached;
	}

	return new Intl.NumberFormat( locale, {
		maximumFractionDigits: 1,
	} ).format( value );
}
