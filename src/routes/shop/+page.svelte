<script lang="ts">
	import ModelCard from '$lib/components/shop/ModelCard.svelte';

	let { data } = $props();

	let search = $state('');

	const filtered = $derived(
		data.models.filter((m) =>
			!search || m.name.toLowerCase().includes(search.toLowerCase()) || (m.shortDesc ?? '').toLowerCase().includes(search.toLowerCase())
		)
	);
</script>

<svelte:head>
	<title>Shop – PrintForge</title>
</svelte:head>

<div class="section-pad">
	<div class="container-max">
		<!-- Header -->
		<div class="text-center mb-12">
			<h1 class="font-display font-bold text-5xl mb-4">Unsere <span class="gradient-text">Modelle</span></h1>
			<p class="text-base-content/60 text-lg max-w-xl mx-auto">Alle 3D-Modelle individuell konfigurierbar in Größe, Menge und Farbe.</p>
		</div>

		<!-- Search -->
		<div class="max-w-md mx-auto mb-12">
			<label class="input input-bordered flex items-center gap-2 bg-base-200">
				<svg class="w-4 h-4 text-base-content/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
				</svg>
				<input type="text" placeholder="Modell suchen..." bind:value={search} class="grow" />
			</label>
		</div>

		{#if filtered.length === 0}
			<div class="text-center py-20 text-base-content/40">
				<svg class="w-16 h-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
				</svg>
				<p class="text-xl font-semibold mb-2">Keine Modelle gefunden</p>
				<p class="text-sm">Probieren Sie einen anderen Suchbegriff.</p>
			</div>
		{:else}
			<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
				{#each filtered as model}
					<ModelCard {model} />
				{/each}
			</div>
		{/if}
	</div>
</div>
