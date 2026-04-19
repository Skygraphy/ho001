import type { CartItem, OrderQuantity, FilamentColor } from '$lib/types';
import { COLORS } from '$lib/types';
import { nanoid } from 'nanoid';

function createCart() {
	let items = $state<CartItem[]>([]);
	let initialized = $state(false);

	function load() {
		if (initialized || typeof localStorage === 'undefined') return;
		try {
			const stored = localStorage.getItem('pf_cart');
			if (stored) items = JSON.parse(stored);
		} catch {}
		initialized = true;
	}

	function save() {
		if (typeof localStorage === 'undefined') return;
		localStorage.setItem('pf_cart', JSON.stringify(items));
	}

	const count = $derived(items.reduce((sum, i) => sum + 1, 0));
	const subtotalCents = $derived(items.reduce((sum, i) => sum + i.lineTotalCents, 0));

	function add(item: Omit<CartItem, 'id'>) {
		const existing = items.find(
			(i) =>
				i.modelId === item.modelId &&
				i.quantity === item.quantity &&
				i.sizeMm === item.sizeMm &&
				i.color === item.color
		);
		if (existing) {
			items = items.map((i) => (i === existing ? { ...i } : i));
		} else {
			items = [...items, { ...item, id: nanoid() }];
		}
		save();
	}

	function remove(id: string) {
		items = items.filter((i) => i.id !== id);
		save();
	}

	function clear() {
		items = [];
		save();
	}

	return {
		get items() { return items; },
		get count() { return count; },
		get subtotalCents() { return subtotalCents; },
		load,
		add,
		remove,
		clear
	};
}

export const cart = createCart();
