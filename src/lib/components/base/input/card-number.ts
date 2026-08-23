import type { Component } from 'svelte';
import type { SVGAttributes } from 'svelte/elements';
import AmexIcon from '$lib/components/foundations/payment-icons/amex-icon.svelte';
import DiscoverIcon from '$lib/components/foundations/payment-icons/discover-icon.svelte';
import MastercardIcon from '$lib/components/foundations/payment-icons/mastercard-icon.svelte';
import UnionPayIcon from '$lib/components/foundations/payment-icons/union-pay-icon.svelte';
import VisaIcon from '$lib/components/foundations/payment-icons/visa-icon.svelte';

type PaymentIcon = Component<SVGAttributes<SVGSVGElement>>;

export type PaymentCardType = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unionpay' | 'unknown';

export type CardPattern = {
	name: string;
	pattern: RegExp;
	card: PaymentCardType;
	icon: PaymentIcon;
};

const cardTypes: CardPattern[] = [
	{
		name: 'Visa',
		pattern: /^4[0-9]{3,}$/,
		card: 'visa',
		icon: VisaIcon
	},
	{
		name: 'MasterCard',
		pattern: /^5[1-5][0-9]{2,}$/,
		card: 'mastercard',
		icon: MastercardIcon
	},
	{
		name: 'American Express',
		pattern: /^3[47][0-9]{2,}$/,
		card: 'amex',
		icon: AmexIcon
	},
	{
		name: 'Discover',
		pattern: /^6(?:011|5[0-9]{2}|4[4-9][0-9])[0-9]{12}$/,
		card: 'discover',
		icon: DiscoverIcon
	},
	{
		name: 'UnionPay',
		pattern: /^(62|88)[0-9]{14,17}$/,
		card: 'unionpay',
		icon: UnionPayIcon
	},
	{
		name: 'Unknown',
		pattern: /.*/,
		card: 'unknown',
		icon: MastercardIcon
	}
];

export function detectCardType(number: string): CardPattern {
	const sanitizedNumber = number.replace(/\D/g, '');
	return (
		cardTypes.find((cardType) => cardType.pattern.test(sanitizedNumber)) ??
		cardTypes[cardTypes.length - 1]
	);
}

/** Format the card number in groups of 4 digits (i.e. 1234 5678 9012 3456). */
export function formatCardNumber(number: string) {
	const cleaned = number.replace(/\D/g, '');
	const match = cleaned.match(/\d{1,4}/g);
	return match ? match.join(' ') : cleaned;
}
