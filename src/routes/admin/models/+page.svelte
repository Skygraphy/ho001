<script lang="ts">
	import { formatCents } from '$lib/utils/pricing';

	let { data } = $props();
</script>

<svelte:head><title>Modelle – Admin</title></svelte:head>

<div class="p-8">
	<div class="flex items-center justify-between mb-8">
		<div>
			<h1 class="font-display font-bold text-3xl">Modelle</h1>
			<p class="text-base-content/60 mt-1">{data.models.length} Modell(e) gesamt</p>
		</div>
		<a href="/admin/models/new" class="btn btn-primary gap-2">
			<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
			</svg>
			Neues Modell
		</a>
	</div>

	<div class="glass-card overflow-hidden">
		<table class="table">
			<thead>
				<tr>
					<th>Bild</th>
					<th>Name</th>
					<th>Grundpreis</th>
					<th>Status</th>
					<th>Featured</th>
					<th>Aktionen</th>
				</tr>
			</thead>
			<tbody>
				{#each data.models as model}
					<tr class="hover">
						<td>
							{#if model.images.length > 0}
								<img src={model.images[0]} alt={model.name} class="w-12 h-12 rounded-lg object-cover bg-base-300" />
							{:else}
								<div class="w-12 h-12 rounded-lg bg-base-300 flex items-center justify-center">
									<svg class="w-6 h-6 text-base-content/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
									</svg>
								</div>
							{/if}
						</td>
						<td>
							<div>
								<p class="font-semibold">{model.name}</p>
								<p class="text-xs text-base-content/40">/shop/{model.slug}</p>
							</div>
						</td>
						<td class="font-bold text-primary">{formatCents(model.basePriceCents)}</td>
						<td>
							<span class="badge {model.isActive ? 'badge-success' : 'badge-error'} badge-sm">
								{model.isActive ? 'Aktiv' : 'Inaktiv'}
							</span>
						</td>
						<td>
							{#if model.isFeatured}
								<span class="badge badge-secondary badge-sm">Featured</span>
							{:else}
								<span class="text-base-content/30 text-xs">–</span>
							{/if}
						</td>
						<td>
							<div class="flex gap-2">
								<a href="/admin/models/{model.id}" class="btn btn-ghost btn-xs">Bearbeiten</a>
								<a href="/shop/{model.slug}" target="_blank" class="btn btn-ghost btn-xs">Ansehen</a>
							</div>
						</td>
					</tr>
				{:else}
					<tr>
						<td colspan="6" class="text-center py-12 text-base-content/40">
							Noch keine Modelle. <a href="/admin/models/new" class="text-primary">Erstes Modell erstellen →</a>
						</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</div>
