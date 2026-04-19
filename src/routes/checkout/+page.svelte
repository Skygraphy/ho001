<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { formatCents, calculateShipping } from '$lib/utils/pricing';
	import { COLORS } from '$lib/types';
	import { onMount } from 'svelte';
	import { enhance } from '$app/forms';
	import { loadStripe } from '@stripe/stripe-js';
	import { goto } from '$app/navigation';

	let { data, form } = $props();

	let loading = $state(false);
	let stripeInstance: any = null;
	let elements: any = null;
	let paymentElement: any = null;
	let stripeReady = $state(false);
	let clientSecret = $state('');
	let step = $state<'address' | 'payment'>('address');

	let customerName = $state('');
	let customerEmail = $state('');
	let customerPhone = $state('');
	let shippingLine1 = $state('');
	let shippingLine2 = $state('');
	let shippingCity = $state('');
	let shippingState = $state('');
	let shippingPostalCode = $state('');
	let shippingCountry = $state('DE');

	const shipping = $derived(calculateShipping(cart.subtotalCents));
	const total = $derived(cart.subtotalCents + shipping);

	onMount(async () => {
		cart.load();
		stripeInstance = await loadStripe(data.stripeKey);
	});

	$effect(() => {
		if (form?.clientSecret && stripeInstance && !elements) {
			clientSecret = form.clientSecret;
			step = 'payment';
			initStripeElements(form.clientSecret);
		}
	});

	async function initStripeElements(secret: string) {
		elements = stripeInstance.elements({
			clientSecret: secret,
			appearance: {
				theme: 'night',
				variables: {
					colorPrimary: '#6366f1',
					colorBackground: '#252540',
					colorText: '#e2e8f0',
					fontFamily: 'Inter, system-ui, sans-serif',
					borderRadius: '8px'
				}
			}
		});
		paymentElement = elements.create('payment');
		paymentElement.mount('#payment-element');
		stripeReady = true;
	}

	async function submitPayment() {
		if (!stripeInstance || !elements) return;
		loading = true;
		try {
			const { error } = await stripeInstance.confirmPayment({
				elements,
				confirmParams: {
					return_url: `${window.location.origin}/checkout/success`
				}
			});
			if (error) {
				alert(error.message);
			}
		} finally {
			loading = false;
		}
	}
</script>

<svelte:head><title>Kasse – PrintForge</title></svelte:head>

<div class="section-pad">
	<div class="container-max max-w-5xl">
		<div class="mb-8">
			<div class="breadcrumbs text-sm">
				<ul>
					<li><a href="/">Start</a></li>
					<li><a href="/cart">Warenkorb</a></li>
					<li class="text-primary">Kasse</li>
				</ul>
			</div>
			<h1 class="font-display font-bold text-4xl mt-2">Kasse</h1>
		</div>

		{#if cart.items.length === 0}
			<div class="text-center py-20">
				<p class="text-xl mb-4">Ihr Warenkorb ist leer.</p>
				<a href="/shop" class="btn btn-primary">Zum Shop</a>
			</div>
		{:else}
			<div class="grid grid-cols-1 lg:grid-cols-5 gap-8">
				<!-- Form -->
				<div class="lg:col-span-3">
					{#if step === 'address'}
						<form
							method="POST"
							use:enhance={() => {
								loading = true;
								return async ({ update }) => {
									loading = false;
									await update();
								};
							}}
						>
							<!-- Hidden cart data -->
							<input type="hidden" name="cart" value={JSON.stringify(cart.items)} />
							<input type="hidden" name="subtotalCents" value={cart.subtotalCents} />
							<input type="hidden" name="shippingCents" value={shipping} />

							<div class="glass-card p-6 space-y-6">
								<h2 class="font-display font-bold text-xl">Ihre Daten</h2>

								<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
									<div class="form-control">
										<label class="label" for="name"><span class="label-text">Name *</span></label>
										<input id="name" name="customerName" type="text" bind:value={customerName} required class="input input-bordered" placeholder="Max Mustermann" />
									</div>
									<div class="form-control">
										<label class="label" for="email"><span class="label-text">E-Mail *</span></label>
										<input id="email" name="customerEmail" type="email" bind:value={customerEmail} required class="input input-bordered" placeholder="max@beispiel.de" />
									</div>
									<div class="form-control sm:col-span-2">
										<label class="label" for="phone"><span class="label-text">Telefon</span></label>
										<input id="phone" name="customerPhone" type="tel" bind:value={customerPhone} class="input input-bordered" placeholder="+49 123 456789" />
									</div>
								</div>

								<h2 class="font-display font-bold text-xl">Lieferadresse</h2>

								<div class="space-y-4">
									<div class="form-control">
										<label class="label" for="line1"><span class="label-text">Straße & Hausnummer *</span></label>
										<input id="line1" name="shippingLine1" type="text" bind:value={shippingLine1} required class="input input-bordered" placeholder="Musterstraße 1" />
									</div>
									<div class="form-control">
										<label class="label" for="line2"><span class="label-text">Adresszusatz</span></label>
										<input id="line2" name="shippingLine2" type="text" bind:value={shippingLine2} class="input input-bordered" placeholder="Wohnung, Etage..." />
									</div>
									<div class="grid grid-cols-2 gap-4">
										<div class="form-control">
											<label class="label" for="plz"><span class="label-text">PLZ *</span></label>
											<input id="plz" name="shippingPostalCode" type="text" bind:value={shippingPostalCode} required class="input input-bordered" placeholder="12345" />
										</div>
										<div class="form-control">
											<label class="label" for="city"><span class="label-text">Stadt *</span></label>
											<input id="city" name="shippingCity" type="text" bind:value={shippingCity} required class="input input-bordered" placeholder="Berlin" />
										</div>
									</div>
									<div class="grid grid-cols-2 gap-4">
										<div class="form-control">
											<label class="label" for="state"><span class="label-text">Bundesland</span></label>
											<input id="state" name="shippingState" type="text" bind:value={shippingState} class="input input-bordered" placeholder="Bayern" />
										</div>
										<div class="form-control">
											<label class="label" for="country"><span class="label-text">Land</span></label>
											<select id="country" name="shippingCountry" bind:value={shippingCountry} class="select select-bordered w-full">
												<option value="DE">Deutschland</option>
												<option value="AT">Österreich</option>
												<option value="CH">Schweiz</option>
												<option value="FR">Frankreich</option>
												<option value="NL">Niederlande</option>
											</select>
										</div>
									</div>
								</div>

								{#if form?.error}
									<div class="alert alert-error"><span>{form.error}</span></div>
								{/if}

								<button type="submit" disabled={loading} class="btn btn-primary w-full font-bold text-base">
									{#if loading}
										<span class="loading loading-spinner"></span>
									{/if}
									Weiter zur Zahlung →
								</button>
							</div>
						</form>

					{:else}
						<!-- Payment Step -->
						<div class="glass-card p-6 space-y-6">
							<div class="flex items-center gap-3">
								<button onclick={() => step = 'address'} class="btn btn-ghost btn-sm btn-circle">←</button>
								<h2 class="font-display font-bold text-xl">Zahlung</h2>
							</div>

							<div id="payment-element" class="min-h-[200px]">
								{#if !stripeReady}
									<div class="flex items-center justify-center h-32">
										<span class="loading loading-spinner loading-lg text-primary"></span>
									</div>
								{/if}
							</div>

							<button onclick={submitPayment} disabled={loading || !stripeReady} class="btn btn-primary w-full font-bold text-base gap-2">
								{#if loading}
									<span class="loading loading-spinner"></span>
								{:else}
									<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
									</svg>
								{/if}
								{formatCents(total)} sicher bezahlen
							</button>

							<p class="text-center text-xs text-base-content/40">🔒 Durch Stripe SSL-verschlüsselt. Ihre Kartendaten verlassen niemals unsere Server.</p>
						</div>
					{/if}
				</div>

				<!-- Order Summary -->
				<div class="lg:col-span-2">
					<div class="glass-card p-6 space-y-4 sticky top-24">
						<h2 class="font-display font-bold text-xl">Bestellübersicht</h2>

						<div class="space-y-3">
							{#each cart.items as item (item.id)}
								<div class="flex gap-3 items-start">
									<div class="w-12 h-12 rounded-lg bg-base-300 flex-shrink-0 overflow-hidden">
										{#if item.modelImage}
											<img src={item.modelImage} alt={item.modelName} class="w-full h-full object-cover" />
										{/if}
									</div>
									<div class="flex-1 min-w-0">
										<p class="text-sm font-semibold truncate">{item.modelName}</p>
										<p class="text-xs text-base-content/50">{item.quantity} Stk. · {item.sizeMm}mm · {COLORS[item.color]}</p>
									</div>
									<p class="text-sm font-bold text-primary flex-shrink-0">{formatCents(item.lineTotalCents)}</p>
								</div>
							{/each}
						</div>

						<div class="border-t border-white/10 pt-4 space-y-2 text-sm">
							<div class="flex justify-between text-base-content/70">
								<span>Zwischensumme</span>
								<span>{formatCents(cart.subtotalCents)}</span>
							</div>
							<div class="flex justify-between text-base-content/70">
								<span>Versand</span>
								<span class={shipping === 0 ? 'text-success' : ''}>{shipping === 0 ? 'Kostenlos' : formatCents(shipping)}</span>
							</div>
							<div class="flex justify-between font-bold text-lg border-t border-white/10 pt-2">
								<span>Gesamt</span>
								<span class="text-primary">{formatCents(total)}</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>
