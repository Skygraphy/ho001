export function formatCents(cents: number): string {
	return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(cents / 100);
}

export function formatDate(date: Date | string): string {
	return new Intl.DateTimeFormat('de-DE', { dateStyle: 'medium' }).format(new Date(date));
}

export function calculateShipping(subtotalCents: number): number {
	return subtotalCents >= 15000 ? 0 : 590;
}

export function generateOrderNumber(): string {
	const date = new Date();
	const ymd = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
	const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
	return `ORD-${ymd}-${rand}`;
}

export function generateAccessToken(): string {
	const array = new Uint8Array(32);
	crypto.getRandomValues(array);
	return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('');
}
