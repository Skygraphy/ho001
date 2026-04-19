<script lang="ts">
	import { enhance } from '$app/forms';

	let { form } = $props();
	let loading = $state(false);
</script>

<svelte:head><title>Admin Login – PrintForge</title></svelte:head>

<div class="min-h-screen flex items-center justify-center bg-base-100 p-4">
	<div class="w-full max-w-md">
		<div class="text-center mb-8">
			<div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-4">
				<svg class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
				</svg>
			</div>
			<h1 class="font-display font-bold text-2xl">PrintForge Admin</h1>
			<p class="text-base-content/60 text-sm mt-1">Bitte melden Sie sich an</p>
		</div>

		<form method="POST" use:enhance={() => {
			loading = true;
			return async ({ update }) => { loading = false; await update(); };
		}} class="glass-card p-6 space-y-4">
			{#if form?.error}
				<div class="alert alert-error"><span>{form.error}</span></div>
			{/if}

			<div class="form-control">
				<label class="label" for="email"><span class="label-text">E-Mail</span></label>
				<input id="email" name="email" type="email" required class="input input-bordered" placeholder="admin@printforge.de" />
			</div>

			<div class="form-control">
				<label class="label" for="password"><span class="label-text">Passwort</span></label>
				<input id="password" name="password" type="password" required class="input input-bordered" />
			</div>

			<button type="submit" disabled={loading} class="btn btn-primary w-full font-bold">
				{#if loading}<span class="loading loading-spinner"></span>{/if}
				Anmelden
			</button>
		</form>

		<p class="text-center mt-4"><a href="/" class="text-sm text-base-content/40 hover:text-primary">← Zurück zur Website</a></p>
	</div>
</div>
