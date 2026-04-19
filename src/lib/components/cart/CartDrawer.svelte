<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { formatCents, calculateShipping } from '$lib/utils/pricing';
	import { goto } from '$app/navigation';
	import { COLORS } from '$lib/types';

	let { open = $bindable(false) } = $props();

	const shipping = $derived(calculateShipping(cart.subtotalCents));
	const total = $derived(cart.subtotalCents + shipping);
</script>

<!-- Backdrop -->
{#if open}
	<div class="fixed inset-0 bg-black/60 backdrop-blur-sm z-40" onclick={() => open = false} role="presentation"></div>
{/if}

<!-- Drawer -->
<div class="fixed top-0 right-0 h-full w-full max-w-md bg-base-200 shadow-2xl z-50 flex flex-col transition-transform duration-300 {open ? 'translate-x-0' : 'translate-x-full'}">
	<!-- Header -->
	<div class="flex items-center justify-between p-6 border-b border-white/5">
		<h2 class="font-display font-bold text-xl">Warenkorb</h2>
		<button onclick={() => open = false} class="btn btn-ghost btn-circle btn-sm" aria-label="Warenkorb schließen">
			<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
			</svg>
		</button>
	</div>

	<!-- Items -->
	<div class="flex-1 overflow-y-auto p-6 space-y-4">
		{#if cart.items.length === 0}
			<div class="flex flex-col items-center justify-center h-full gap-4 text-base-content/40">
				<svg class="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
				</svg>
				<p class="text-center">Ihr Warenkorb ist leer.<br/>Entdecken Sie unsere Modelle!</p>
				<a href="/shop" onclick={() => open = false} class="btn btn-primary btn-sm">Zum Shop</a>
			</div>
		{:else}
			{#each cart.items as item (item.id)}
				<div class="glass-card p-4 flex gap-4">
					{#if item.modelImage}
						<img src={item.modelImage} alt={item.modelName} class="w-16 h-16 rounded-lg object-cover bg-base-300" />
					{:else}
						<div class="w-16 h-16 rounded-lg bg-base-300 flex items-center justify-center">
							<svg class="w-8 h-8 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
							</svg>
						</div>
					{/if}
					<div class="flex-1 min-w-0">
						<p class="font-semibold text-sm truncate">{item.modelName}</p>
						<p class="text-xs text-base-content/50 mt-1">{item.quantity} Stk. · {item.sizeMm}mm · {COLORS[item.color]}</p>
						<p class="text-primary font-bold text-sm mt-1">{formatCents(item.lineTotalCents)}</p>
					</div>
					<button onclick={() => cart.remove(item.id)} class="btn btn-ghost btn-xs btn-circle text-error" aria-label="Artikel entfernen">
						<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
						</svg>
					</button>
				</div>
			{/each}
		{/if}
	</div>

	<!-- Footer -->
	{#if cart.items.length > 0}
		<div class="border-t border-white/5 p-6 space-y-4">
			<div class="space-y-2 text-sm">
				<div class="flex justify-between text-base-content/70">
					<span>Zwischensumme</span>
					<span>{formatCents(cart.subtotalCents)}</span>
				</div>
				<div class="flex justify-between text-base-content/70">
					<span>Versand</span>
					<span>{shipping === 0 ? '<span class="text-success">Kostenlos</span>' : formatCents(shipping)}</span>
				</div>
				{#if shipping === 0}
					<p class="text-xs text-success">Kostenloser Versand ab 150 €!</p>
				{:else}
					<p class="text-xs text-base-content/40">Noch {formatCents(15000 - cart.subtotalCents)} bis kostenlosem Versand</p>
				{/if}
				<div class="flex justify-between font-bold text-lg pt-2 border-t border-white/5">
					<span>Gesamt</span>
					<span class="text-primary">{formatCents(total)}</span>
				</div>
			</div>

			<div class="space-y-2">
				<button
					onclick={() => { open = false; goto('/checkout'); }}
					class="btn btn-primary w-full font-semibold"
				>
					Zur Kasse →
				</button>
				<a href="/cart" onclick={() => open = false} class="btn btn-ghost w-full btn-sm">Warenkorb ansehen</a>
			</div>
		</div>
	{/if}
</div>
