export interface CartItem {
	id: string;
	modelId: string;
	modelName: string;
	modelSlug: string;
	modelImage: string | null;
	quantity: 50 | 100 | 300 | 500;
	sizeMm: number;
	color: 'white' | 'gold' | 'black' | 'other';
	colorLabel: string;
	unitPriceCents: number;
	lineTotalCents: number;
}

export interface ShippingAddress {
	name: string;
	line1: string;
	line2?: string;
	city: string;
	state: string;
	postalCode: string;
	country: string;
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export const ORDER_QUANTITIES = [50, 100, 300, 500] as const;
export type OrderQuantity = typeof ORDER_QUANTITIES[number];

export const COLORS = {
	white: 'Weiß',
	gold: 'Gold (Metallic)',
	black: 'Schwarz',
	other: 'Andere (Anfrage)'
} as const;

export type FilamentColor = keyof typeof COLORS;

export const SHIPPING_RATES = [
	{ label: 'Standard (3-5 Werktage)', cents: 590, days: '3-5' },
	{ label: 'Express (1-2 Werktage)', cents: 1290, days: '1-2' }
] as const;

export const FREE_SHIPPING_THRESHOLD_CENTS = 15000;
