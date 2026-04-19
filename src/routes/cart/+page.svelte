<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { formatCents, calculateShipping } from '$lib/utils/pricing';
	import { COLORS } from '$lib/types';
	import { onMount } from 'svelte';

	onMount(() => cart.load());

	const shipping = $derived(calculateShipping(cart.subtotalCents));
	const total = $derived(cart.subtotalCents + shipping);
</script>

<svelte:head><title>Warenkorb – PrintForge</title></svelte:head>

<div class="section-pad">
	<div class="container-max max-w-4xl">
		<h1 class="font-display font-bold text-4xl mb-8">Warenkorb</h1>

		{#if cart.items.length === 0}
			<div class="text-center py-20 text-base-content/40">
				<svg class="w-20 h-20 mx-auto mb-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
				</svg>
				<p class="text-2xl font-bold mb-2">Ihr Warenkorb ist leer</p>
				<p class="mb-6">Noch kein Modell konfiguriert?</p>
				<a href="/shop" class="btn btn-primary">Zum Shop</a>
			</div>
		{:else}
			<div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
				<!-- Items -->
				<div class="lg:col-span-2 space-y-4">
					{#each cart.items as item (item.id)}
						<div class="glass-card p-4 flex gap-4">
							{#if item.modelImage}
								<img src={item.modelImage} alt={item.modelName} class="w-20 h-20 rounded-xl object-cover bg-base-300 flex-shrink-0" />
							{:else}
								<div class="w-20 h-20 rounded-xl bg-base-300 flex items-center justify-center flex-shrink-0">
									<svg class="w-10 h-10 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
									</svg>
								</div>
							{/if}

							<div class="flex-1">
								<a href="/shop/{item.modelSlug}" class="font-display font-bold text-lg hover:text-primary transition-colors">{item.modelName}</a>
								<div class="flex flex-wrap gap-2 mt-2">
									<span class="badge badge-outline text-xs">{item.quantity} Stk.</span>
									<span class="badge badge-outline text-xs">{item.sizeMm}mm</span>
									<span class="badge badge-outline text-xs">{COLORS[item.color]}</span>
								</div>
								<div class="flex items-center justify-between mt-3">
									<p class="font-bold text-primary text-lg">{formatCents(item.lineTotalCents)}</p>
									<button onclick={() => cart.remove(item.id)} class="btn btn-ghost btn-sm text-error gap-1">
										<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
										</svg>
										Entfernen
									</button>
								</div>
							</div>
						</div>
					{/each}

					<button onclick={() => cart.clear()} class="btn btn-ghost btn-sm text-base-content/40">Warenkorb leeren</button>
				</div>

				<!-- Summary -->
				<div class="space-y-4">
					<div class="glass-card p-6 space-y-4">
						<h2 class="font-display font-bold text-xl">Bestellübersicht</h2>

						<div class="space-y-2 text-sm">
							<div class="flex justify-between text-base-content/70">
								<span>Zwischensumme</span>
								<span>{formatCents(cart.subtotalCents)}</span>
							</div>
							<div class="flex justify-between text-base-content/70">
								<span>Versand</span>
								<span class={shipping === 0 ? 'text-success' : ''}>{shipping === 0 ? 'Kostenlos' : formatCents(shipping)}</span>
							</div>
							{#if shipping > 0}
								<p class="text-xs text-base-content/40 bg-base-300/50 rounded-lg p-2">
									Noch {formatCents(15000 - cart.subtotalCents)} bis kostenlosem Versand!
								</p>
							{/if}
							<div class="border-t border-white/10 pt-2 flex justify-between font-bold text-lg">
								<span>Gesamt</span>
								<span class="text-primary">{formatCents(total)}</span>
							</div>
						</div>

						<a href="/checkout" class="btn btn-primary w-full font-bold">
							Zur Kasse →
						</a>

						<div class="text-center">
							<p class="text-xs text-base-content/40">Sichere Zahlung via</p>
							<div class="flex justify-center gap-2 mt-1">
								{#each ['Kreditkarte', 'SEPA', 'PayPal'] as method}
									<span class="badge badge-ghost badge-xs">{method}</span>
								{/each}
							</div>
						</div>
					</div>

					<div class="glass-card p-4">
						<p class="text-xs text-base-content/50 text-center">🔒 SSL-verschlüsselt · ↩️ 14 Tage Rückgabe · 🚀 48h Express</p>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>
