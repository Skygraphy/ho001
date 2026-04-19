<script lang="ts">
	import { enhance } from '$app/forms';
	import { ORDER_QUANTITIES, COLORS } from '$lib/types';

	let { data, form } = $props();
	let { model } = data;

	let loading = $state(false);
	let deleteConfirm = $state(false);

	const priceFor = (qty: number) => model.pricingRules.find(r => r.quantity === qty)?.priceCents ?? '';
	const surchargeFor = (color: string) => model.colorSurcharges.find(s => s.color === color)?.surchargeCents ?? 0;
</script>

<svelte:head><title>{model.name} bearbeiten – Admin</title></svelte:head>

<div class="p-8">
	<div class="flex items-center justify-between mb-8">
		<div class="flex items-center gap-4">
			<a href="/admin/models" class="btn btn-ghost btn-sm btn-circle">←</a>
			<div>
				<h1 class="font-display font-bold text-3xl">{model.name}</h1>
				<p class="text-base-content/60 mt-1">Modell bearbeiten</p>
			</div>
		</div>
		<a href="/shop/{model.slug}" target="_blank" class="btn btn-ghost btn-sm">Im Shop ansehen →</a>
	</div>

	{#if form?.success}
		<div class="alert alert-success mb-6"><span>Modell erfolgreich gespeichert!</span></div>
	{/if}
	{#if form?.error}
		<div class="alert alert-error mb-6"><span>{form.error}</span></div>
	{/if}

	<form method="POST" action="?/update" use:enhance={() => {
		loading = true;
		return async ({ update }) => { loading = false; await update(); };
	}} class="max-w-3xl space-y-6">
		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Grunddaten</h2>

			<div class="form-control">
				<label class="label" for="name"><span class="label-text">Name *</span></label>
				<input id="name" name="name" type="text" required value={model.name} class="input input-bordered" />
			</div>

			<div class="form-control">
				<label class="label" for="shortDesc"><span class="label-text">Kurzbeschreibung</span></label>
				<input id="shortDesc" name="shortDesc" type="text" value={model.shortDesc ?? ''} class="input input-bordered" maxlength="500" />
			</div>

			<div class="form-control">
				<label class="label" for="desc"><span class="label-text">Beschreibung</span></label>
				<textarea id="desc" name="description" rows="4" class="textarea textarea-bordered w-full">{model.description ?? ''}</textarea>
			</div>

			<div class="form-control">
				<label class="label" for="images"><span class="label-text">Bild-URLs (eine pro Zeile)</span></label>
				<textarea id="images" name="images" rows="3" class="textarea textarea-bordered w-full font-mono text-sm">{model.images.join('\n')}</textarea>
			</div>

			<div class="flex gap-6">
				<label class="label cursor-pointer gap-2">
					<input name="isActive" type="checkbox" class="toggle toggle-success" checked={model.isActive} />
					<span class="label-text">Aktiv</span>
				</label>
				<label class="label cursor-pointer gap-2">
					<input name="isFeatured" type="checkbox" class="toggle toggle-secondary" checked={model.isFeatured} />
					<span class="label-text">Featured</span>
				</label>
			</div>
		</div>

		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Preise nach Menge (Cent)</h2>
			<div class="grid grid-cols-2 gap-4">
				{#each ORDER_QUANTITIES as qty}
					<div class="form-control">
						<label class="label"><span class="label-text">{qty} Stück</span></label>
						<input name="price_{qty}" type="number" min="0" value={priceFor(qty)} class="input input-bordered" placeholder="0" />
					</div>
				{/each}
			</div>
		</div>

		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Farbaufschläge (Cent)</h2>
			<div class="grid grid-cols-2 gap-4">
				{#each Object.entries(COLORS) as [key, label]}
					<div class="form-control">
						<label class="label"><span class="label-text">{label}</span></label>
						<input name="surcharge_{key}" type="number" min="0" value={surchargeFor(key)} class="input input-bordered" />
					</div>
				{/each}
			</div>
		</div>

		<div class="flex gap-4">
			<button type="submit" disabled={loading} class="btn btn-primary flex-1">
				{#if loading}<span class="loading loading-spinner"></span>{/if}
				Änderungen speichern
			</button>
			<a href="/admin/models" class="btn btn-ghost">Abbrechen</a>
		</div>
	</form>

	<!-- Delete -->
	<div class="max-w-3xl mt-8 glass-card p-6 border border-error/20">
		<h2 class="font-semibold text-error mb-2">Gefahrenzone</h2>
		<p class="text-sm text-base-content/60 mb-4">Das Löschen eines Modells kann nicht rückgängig gemacht werden.</p>
		{#if !deleteConfirm}
			<button onclick={() => deleteConfirm = true} class="btn btn-error btn-outline btn-sm">Modell löschen</button>
		{:else}
			<form method="POST" action="?/delete">
				<p class="text-sm text-error font-semibold mb-3">Wirklich löschen? Diese Aktion ist nicht umkehrbar.</p>
				<div class="flex gap-3">
					<button type="submit" class="btn btn-error btn-sm">Ja, endgültig löschen</button>
					<button type="button" onclick={() => deleteConfirm = false} class="btn btn-ghost btn-sm">Abbrechen</button>
				</div>
			</form>
		{/if}
	</div>
</div>
