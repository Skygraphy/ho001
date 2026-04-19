<script lang="ts">
	import ConfiguratorPanel from '$lib/components/shop/ConfiguratorPanel.svelte';
	import { cart } from '$lib/stores/cart.svelte';

	let { data } = $props();
	const model = $derived(data.model);

	let selectedImageIdx = $state(0);
	let cartOpen = $state(false);
</script>

<svelte:head>
	<title>{model.name} – PrintForge</title>
	<meta name="description" content={model.shortDesc ?? model.description ?? ''} />
</svelte:head>

<div class="section-pad">
	<div class="container-max">
		<!-- Breadcrumb -->
		<div class="breadcrumbs text-sm mb-8">
			<ul>
				<li><a href="/">Start</a></li>
				<li><a href="/shop">Shop</a></li>
				<li class="text-primary">{model.name}</li>
			</ul>
		</div>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
			<!-- Images -->
			<div class="space-y-4">
				<div class="aspect-square rounded-2xl overflow-hidden bg-base-200">
					{#if model.images.length > 0}
						<img
							src={model.images[selectedImageIdx]}
							alt={model.name}
							class="w-full h-full object-cover"
						/>
					{:else}
						<div class="w-full h-full flex items-center justify-center">
							<svg class="w-32 h-32 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="0.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
							</svg>
						</div>
					{/if}
				</div>

				{#if model.images.length > 1}
					<div class="flex gap-2 overflow-x-auto pb-2">
						{#each model.images as img, i}
							<button
								onclick={() => selectedImageIdx = i}
								class="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors {selectedImageIdx === i ? 'border-primary' : 'border-transparent'}"
							>
								<img src={img} alt={`${model.name} ${i + 1}`} class="w-full h-full object-cover" />
							</button>
						{/each}
					</div>
				{/if}
			</div>

			<!-- Details + Configurator -->
			<div class="space-y-6">
				<div>
					{#if model.isFeatured}
						<span class="badge badge-secondary mb-3">Featured</span>
					{/if}
					<h1 class="font-display font-bold text-3xl lg:text-4xl mb-3">{model.name}</h1>
					{#if model.shortDesc}
						<p class="text-base-content/70 text-lg">{model.shortDesc}</p>
					{/if}
				</div>

				{#if model.description}
					<div class="prose prose-invert max-w-none text-base-content/70 text-sm leading-relaxed">
						{model.description}
					</div>
				{/if}

				<!-- Specs badges -->
				<div class="flex flex-wrap gap-2">
					<span class="badge badge-outline">Min. 18mm Größe</span>
					<span class="badge badge-outline">50–500 Stk. Menge</span>
					<span class="badge badge-outline">3 Standardfarben</span>
					<span class="badge badge-outline">48h Lieferung</span>
				</div>

				<ConfiguratorPanel
					{model}
					pricingRules={model.pricingRules}
					colorSurcharges={model.colorSurcharges}
					onAddedToCart={() => cartOpen = true}
				/>

				<!-- Trust signals -->
				<div class="grid grid-cols-3 gap-4">
					{#each [
						{ icon: '🔒', label: 'SSL-sicher' },
						{ icon: '🚀', label: '48h Lieferung' },
						{ icon: '↩️', label: 'Rückgabe' }
					] as trust}
						<div class="text-center p-3 glass-card">
							<div class="text-2xl mb-1">{trust.icon}</div>
							<p class="text-xs text-base-content/60">{trust.label}</p>
						</div>
					{/each}
				</div>
			</div>
		</div>
	</div>
</div>
