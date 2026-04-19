<script lang="ts">
	import { enhance } from '$app/forms';
	import { ORDER_QUANTITIES, COLORS } from '$lib/types';

	let { form } = $props();
	let loading = $state(false);
</script>

<svelte:head><title>Neues Modell – Admin</title></svelte:head>

<div class="p-8">
	<div class="flex items-center gap-4 mb-8">
		<a href="/admin/models" class="btn btn-ghost btn-sm btn-circle">←</a>
		<div>
			<h1 class="font-display font-bold text-3xl">Neues Modell</h1>
			<p class="text-base-content/60 mt-1">3D-Druckmodell hinzufügen</p>
		</div>
	</div>

	<form method="POST" use:enhance={() => {
		loading = true;
		return async ({ update }) => { loading = false; await update(); };
	}} class="max-w-3xl space-y-6">
		{#if form?.error}
			<div class="alert alert-error"><span>{form.error}</span></div>
		{/if}

		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Grunddaten</h2>

			<div class="form-control">
				<label class="label" for="name"><span class="label-text">Name *</span></label>
				<input id="name" name="name" type="text" required class="input input-bordered" placeholder="z.B. Trophäen-Modell XL" />
			</div>

			<div class="form-control">
				<label class="label" for="shortDesc"><span class="label-text">Kurzbeschreibung</span></label>
				<input id="shortDesc" name="shortDesc" type="text" class="input input-bordered" placeholder="Max. 500 Zeichen" maxlength="500" />
			</div>

			<div class="form-control">
				<label class="label" for="desc"><span class="label-text">Beschreibung</span></label>
				<textarea id="desc" name="description" rows="4" class="textarea textarea-bordered w-full" placeholder="Detaillierte Beschreibung des Modells..."></textarea>
			</div>

			<div class="form-control">
				<label class="label" for="images"><span class="label-text">Bild-URLs (eine pro Zeile)</span></label>
				<textarea id="images" name="images" rows="3" class="textarea textarea-bordered w-full font-mono text-sm" placeholder="https://example.com/bild1.jpg&#10;https://example.com/bild2.jpg"></textarea>
			</div>

			<div class="flex gap-6">
				<label class="label cursor-pointer gap-2">
					<input name="isActive" type="checkbox" class="toggle toggle-success" checked />
					<span class="label-text">Aktiv (im Shop sichtbar)</span>
				</label>
				<label class="label cursor-pointer gap-2">
					<input name="isFeatured" type="checkbox" class="toggle toggle-secondary" />
					<span class="label-text">Featured (Startseite)</span>
				</label>
			</div>
		</div>

		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Preise nach Menge (in Cent)</h2>
			<p class="text-sm text-base-content/60">Preise in Euro-Cent eingeben. Z.B. 1990 = 19,90 €</p>

			<div class="grid grid-cols-2 gap-4">
				{#each ORDER_QUANTITIES as qty}
					<div class="form-control">
						<label class="label" for="price_{qty}"><span class="label-text">{qty} Stück (Cent)</span></label>
						<div class="input-group">
							<input id="price_{qty}" name="price_{qty}" type="number" min="0" class="input input-bordered flex-1" placeholder="1990" />
							<span class="input-group-text">ct</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<div class="glass-card p-6 space-y-4">
			<h2 class="font-semibold text-lg">Farbaufschläge (in Cent)</h2>
			<p class="text-sm text-base-content/60">Zusatzkosten pro Farbe. 0 = kein Aufschlag.</p>

			<div class="grid grid-cols-2 gap-4">
				{#each Object.entries(COLORS) as [key, label]}
					<div class="form-control">
						<label class="label" for="surcharge_{key}"><span class="label-text">{label}</span></label>
						<input id="surcharge_{key}" name="surcharge_{key}" type="number" min="0" value="0" class="input input-bordered" />
					</div>
				{/each}
			</div>
		</div>

		<div class="flex gap-4">
			<button type="submit" disabled={loading} class="btn btn-primary flex-1">
				{#if loading}<span class="loading loading-spinner"></span>{/if}
				Modell erstellen
			</button>
			<a href="/admin/models" class="btn btn-ghost">Abbrechen</a>
		</div>
	</form>
</div>
