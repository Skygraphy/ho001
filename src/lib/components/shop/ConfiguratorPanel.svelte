<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { toast } from '$lib/stores/toast.svelte';
	import { formatCents } from '$lib/utils/pricing';
	import { ORDER_QUANTITIES, COLORS, type OrderQuantity, type FilamentColor } from '$lib/types';

	let {
		model,
		pricingRules,
		colorSurcharges,
		onAddedToCart
	}: {
		model: { id: string; name: string; slug: string; images: string[] };
		pricingRules: Array<{ quantity: number; priceCents: number }>;
		colorSurcharges: Array<{ color: string; surchargeCents: number }>;
		onAddedToCart?: () => void;
	} = $props();

	let selectedQuantity = $state<OrderQuantity>(50);
	let selectedColor = $state<FilamentColor>('white');
	let sizeMm = $state(18);
	let customColor = $state('');

	const priceForQuantity = $derived(() => {
		const rule = pricingRules.find((r) => r.quantity === selectedQuantity);
		return rule?.priceCents ?? 0;
	});

	const colorSurcharge = $derived(() => {
		const surcharge = colorSurcharges.find((s) => s.color === selectedColor);
		return surcharge?.surchargeCents ?? 0;
	});

	const totalCents = $derived(priceForQuantity() + colorSurcharge());

	function addToCart() {
		if (sizeMm < 18) {
			toast.error('Mindestgröße ist 18mm');
			return;
		}
		if (totalCents === 0) {
			toast.error('Kein Preis für diese Konfiguration verfügbar');
			return;
		}

		cart.load();
		cart.add({
			modelId: model.id,
			modelName: model.name,
			modelSlug: model.slug,
			modelImage: model.images[0] ?? null,
			quantity: selectedQuantity,
			sizeMm,
			color: selectedColor,
			colorLabel: selectedColor === 'other' && customColor ? customColor : COLORS[selectedColor],
			unitPriceCents: totalCents,
			lineTotalCents: totalCents
		});

		toast.success(`${model.name} zum Warenkorb hinzugefügt!`);
		onAddedToCart?.();
	}
</script>

<div class="glass-card p-6 space-y-6">
	<h2 class="font-display font-bold text-xl">Konfigurieren</h2>

	<!-- Quantity -->
	<div>
		<label class="label"><span class="label-text font-semibold">Menge</span></label>
		<div class="grid grid-cols-2 gap-2">
			{#each ORDER_QUANTITIES as qty}
				{@const rule = pricingRules.find(r => r.quantity === qty)}
				<button
					onclick={() => selectedQuantity = qty}
					class="btn btn-sm {selectedQuantity === qty ? 'btn-primary' : 'btn-ghost border border-white/10'} flex-col h-auto py-3 gap-1"
				>
					<span class="font-bold">{qty} Stk.</span>
					{#if rule}
						<span class="text-xs opacity-70">{formatCents(rule.priceCents)}</span>
					{:else}
						<span class="text-xs opacity-40">Auf Anfrage</span>
					{/if}
				</button>
			{/each}
		</div>
	</div>

	<!-- Size -->
	<div>
		<label class="label" for="size-input">
			<span class="label-text font-semibold">Größe</span>
			<span class="label-text-alt text-primary font-bold">{sizeMm} mm</span>
		</label>
		<div class="flex items-center gap-3">
			<input
				id="size-input"
				type="range"
				min="18"
				max="300"
				step="1"
				bind:value={sizeMm}
				class="range range-primary flex-1"
			/>
			<div class="flex items-center gap-1">
				<input
					type="number"
					min="18"
					bind:value={sizeMm}
					class="input input-bordered input-sm w-20 text-center font-bold"
				/>
				<span class="text-sm text-base-content/60">mm</span>
			</div>
		</div>
		<div class="flex justify-between text-xs text-base-content/40 mt-1 px-1">
			<span>18mm</span>
			<span>300mm</span>
		</div>
		{#if sizeMm > 300}
			<p class="text-xs text-warning mt-1">Größen über 300mm – bitte kontaktieren Sie uns für ein individuelles Angebot.</p>
		{/if}
	</div>

	<!-- Color -->
	<div>
		<label class="label"><span class="label-text font-semibold">Filamentfarbe</span></label>
		<div class="grid grid-cols-2 gap-2">
			{#each Object.entries(COLORS) as [key, label]}
				<button
					onclick={() => selectedColor = key as FilamentColor}
					class="btn btn-sm {selectedColor === key ? 'btn-primary' : 'btn-ghost border border-white/10'} justify-start gap-2"
				>
					<span
						class="w-4 h-4 rounded-full border border-white/20 flex-shrink-0"
						style={key === 'white' ? 'background:#fff' : key === 'gold' ? 'background:linear-gradient(135deg,#fbbf24,#f59e0b)' : key === 'black' ? 'background:#1a1a1a' : 'background:linear-gradient(135deg,#6366f1,#ec4899)'}
					></span>
					<span class="text-xs truncate">{label}</span>
					{#if colorSurcharges.find(s => s.color === key && s.surchargeCents > 0)}
						<span class="ml-auto text-xs text-secondary">+{formatCents(colorSurcharges.find(s => s.color === key)!.surchargeCents)}</span>
					{/if}
				</button>
			{/each}
		</div>
		{#if selectedColor === 'other'}
			<input
				type="text"
				placeholder="Ihre Wunschfarbe beschreiben..."
				bind:value={customColor}
				class="input input-bordered input-sm w-full mt-2"
			/>
		{/if}
	</div>

	<!-- Price summary -->
	<div class="bg-base-300/50 rounded-xl p-4">
		<div class="flex justify-between items-center">
			<div>
				<p class="text-xs text-base-content/50">{selectedQuantity} Stk. · {sizeMm}mm · {COLORS[selectedColor]}</p>
				<p class="font-display font-bold text-2xl text-primary mt-1">{formatCents(totalCents)}</p>
			</div>
			<div class="text-right">
				<p class="text-xs text-base-content/50">inkl. MwSt.</p>
				<p class="text-xs text-success mt-1">ab 150€ kostenloser Versand</p>
			</div>
		</div>
	</div>

	<button
		onclick={addToCart}
		disabled={totalCents === 0}
		class="btn btn-primary w-full font-bold text-base gap-2"
	>
		<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
			<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
		</svg>
		In den Warenkorb
	</button>

	<p class="text-center text-xs text-base-content/40">Sichere Zahlung via Stripe · SSL-verschlüsselt</p>
</div>
