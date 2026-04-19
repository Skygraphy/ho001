<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { formatCents } from '$lib/utils/pricing';
	import { onMount } from 'svelte';
	import { COLORS } from '$lib/types';

	let { data } = $props();
	const order = $derived(data.order);

	onMount(() => cart.clear());

	const statusLabels: Record<string, string> = {
		pending: 'Ausstehend',
		paid: 'Bezahlt',
		processing: 'In Bearbeitung',
		shipped: 'Versendet',
		delivered: 'Zugestellt',
		cancelled: 'Storniert'
	};
</script>

<svelte:head><title>Bestellung bestätigt – PrintForge</title></svelte:head>

<div class="section-pad">
	<div class="container-max max-w-2xl">
		{#if order}
			<!-- Success Banner -->
			<div class="text-center mb-12">
				<div class="w-24 h-24 rounded-full bg-success/20 border-2 border-success flex items-center justify-center mx-auto mb-6">
					<svg class="w-12 h-12 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
					</svg>
				</div>
				<h1 class="font-display font-bold text-4xl mb-2">Vielen Dank!</h1>
				<p class="text-base-content/60 text-lg">Ihre Bestellung wurde erfolgreich aufgegeben.</p>
			</div>

			<!-- Order Info -->
			<div class="glass-card p-6 mb-6">
				<div class="grid grid-cols-2 gap-4 mb-6">
					<div>
						<p class="text-xs text-base-content/40 uppercase tracking-wider">Bestellnummer</p>
						<p class="font-bold text-primary text-lg">{order.orderNumber}</p>
					</div>
					<div>
						<p class="text-xs text-base-content/40 uppercase tracking-wider">Status</p>
						<span class="badge badge-success">{statusLabels[order.status] ?? order.status}</span>
					</div>
					<div>
						<p class="text-xs text-base-content/40 uppercase tracking-wider">Gesamt</p>
						<p class="font-bold text-lg">{formatCents(order.totalCents)}</p>
					</div>
					<div>
						<p class="text-xs text-base-content/40 uppercase tracking-wider">Lieferung an</p>
						<p class="text-sm">{order.shippingCity}, {order.shippingCountry}</p>
					</div>
				</div>

				<h3 class="font-semibold mb-3 text-sm text-base-content/60 uppercase tracking-wider">Bestellpositionen</h3>
				<div class="space-y-2">
					{#each order.items as item}
						<div class="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
							<div>
								<p class="font-semibold text-sm">{item.modelName}</p>
								<p class="text-xs text-base-content/50">{item.quantity} Stk. · {item.sizeMm}mm · {item.color}</p>
							</div>
							<p class="font-bold text-primary text-sm">{formatCents(item.lineTotalCents)}</p>
						</div>
					{/each}
				</div>
			</div>

			<!-- Email confirmation notice -->
			<div class="alert mb-6">
				<svg class="w-5 h-5 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
				</svg>
				<span>Eine Bestätigungs-E-Mail wurde an <strong>{order.customerEmail}</strong> gesendet.</span>
			</div>

			<div class="flex flex-col sm:flex-row gap-4">
				<a href="/orders/{order.id}?token={order.accessToken}" class="btn btn-primary flex-1">
					Bestellung verfolgen →
				</a>
				<a href="/shop" class="btn btn-ghost flex-1">Weitershopen</a>
			</div>
		{:else}
			<div class="text-center py-20">
				<p class="text-xl mb-4">Bestellung nicht gefunden.</p>
				<a href="/" class="btn btn-primary">Zurück zur Startseite</a>
			</div>
		{/if}
	</div>
</div>
