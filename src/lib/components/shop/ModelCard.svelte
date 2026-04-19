<script lang="ts">
	import { formatCents } from '$lib/utils/pricing';

	let {
		model
	}: {
		model: {
			id: string;
			slug: string;
			name: string;
			shortDesc: string | null;
			images: string[];
			basePriceCents: number;
			isFeatured: boolean;
		};
	} = $props();
</script>

<a href="/shop/{model.slug}" class="glass-card overflow-hidden group hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/10 block">
	<!-- Image -->
	<div class="aspect-square bg-base-300 relative overflow-hidden">
		{#if model.images.length > 0}
			<img
				src={model.images[0]}
				alt={model.name}
				class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
			/>
		{:else}
			<div class="w-full h-full flex items-center justify-center">
				<svg class="w-20 h-20 text-base-content/20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
				</svg>
			</div>
		{/if}

		{#if model.isFeatured}
			<div class="absolute top-3 left-3 badge badge-secondary font-semibold text-xs">Featured</div>
		{/if}

		<div class="absolute inset-0 bg-gradient-to-t from-base-300/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
			<span class="btn btn-primary btn-sm">Konfigurieren →</span>
		</div>
	</div>

	<!-- Info -->
	<div class="p-4">
		<h3 class="font-display font-bold text-base group-hover:text-primary transition-colors">{model.name}</h3>
		{#if model.shortDesc}
			<p class="text-sm text-base-content/60 mt-1 line-clamp-2">{model.shortDesc}</p>
		{/if}
		<div class="flex items-center justify-between mt-3">
			<div>
				<p class="text-xs text-base-content/40">ab</p>
				<p class="font-bold text-primary text-lg">{formatCents(model.basePriceCents)}</p>
			</div>
			<div class="flex gap-1">
				<div class="w-4 h-4 rounded-full bg-white border border-base-content/20 shadow-sm" title="Weiß"></div>
				<div class="w-4 h-4 rounded-full bg-yellow-400 border border-base-content/20 shadow-sm" title="Gold"></div>
				<div class="w-4 h-4 rounded-full bg-neutral border border-base-content/20 shadow-sm" title="Schwarz"></div>
			</div>
		</div>
	</div>
</a>
