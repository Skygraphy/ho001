<script lang="ts">
	import { formatCents, formatDate } from '$lib/utils/pricing';

	let { data } = $props();
	const order = $derived(data.order);

	const steps = ['pending', 'paid', 'processing', 'shipped', 'delivered'];
	const stepLabels: Record<string, string> = {
		pending: 'Ausstehend',
		paid: 'Bezahlt',
		processing: 'In Bearbeitung',
		shipped: 'Versendet',
		delivered: 'Zugestellt'
	};
	const currentStep = steps.indexOf(order.status);
</script>

<svelte:head><title>Bestellung {order.orderNumber} – PrintForge</title></svelte:head>

<div class="section-pad">
	<div class="container-max max-w-3xl">
		<h1 class="font-display font-bold text-4xl mb-2">Bestellung</h1>
		<p class="text-primary font-bold text-xl mb-8">{order.orderNumber}</p>

		<!-- Status Stepper -->
		{#if order.status !== 'cancelled'}
			<div class="glass-card p-6 mb-6">
				<h2 class="font-semibold mb-6">Bestellstatus</h2>
				<ul class="steps steps-horizontal w-full">
					{#each steps as step, i}
						<li class="step {i <= currentStep ? 'step-primary' : ''}" data-content={i < currentStep ? '✓' : i === currentStep ? '●' : '○'}>
							<span class="text-xs">{stepLabels[step]}</span>
						</li>
					{/each}
				</ul>

				{#if order.trackingNumber && order.status === 'shipped'}
					<div class="mt-6 bg-base-300/50 rounded-xl p-4">
						<p class="text-sm font-semibold mb-1">Tracking-Nummer</p>
						<p class="font-mono text-primary">{order.trackingNumber}</p>
						{#if order.trackingUrl}
							<a href={order.trackingUrl} target="_blank" rel="noopener" class="btn btn-sm btn-outline mt-2">Sendung verfolgen →</a>
						{/if}
					</div>
				{/if}
			</div>
		{:else}
			<div class="alert alert-error mb-6">
				<span>Diese Bestellung wurde storniert.</span>
			</div>
		{/if}

		<!-- Order Details -->
		<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Lieferadresse</h2>
				<p class="text-sm text-base-content/80 leading-relaxed">
					{order.shippingName}<br/>
					{order.shippingLine1}<br/>
					{#if order.shippingLine2}{order.shippingLine2}<br/>{/if}
					{order.shippingPostalCode} {order.shippingCity}<br/>
					{order.shippingCountry}
				</p>
			</div>
			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Bestelldetails</h2>
				<div class="space-y-2 text-sm">
					<div class="flex justify-between">
						<span class="text-base-content/60">Datum</span>
						<span>{formatDate(order.createdAt)}</span>
					</div>
					<div class="flex justify-between">
						<span class="text-base-content/60">Zwischensumme</span>
						<span>{formatCents(order.subtotalCents)}</span>
					</div>
					<div class="flex justify-between">
						<span class="text-base-content/60">Versand</span>
						<span class={order.shippingCents === 0 ? 'text-success' : ''}>{order.shippingCents === 0 ? 'Kostenlos' : formatCents(order.shippingCents)}</span>
					</div>
					<div class="flex justify-between font-bold text-lg border-t border-white/10 pt-2">
						<span>Gesamt</span>
						<span class="text-primary">{formatCents(order.totalCents)}</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Items -->
		<div class="glass-card p-6">
			<h2 class="font-semibold mb-4">Bestellpositionen</h2>
			<div class="space-y-3">
				{#each order.items as item}
					<div class="flex justify-between items-center py-3 border-b border-white/5 last:border-0">
						<div>
							<p class="font-semibold">{item.modelName}</p>
							<p class="text-sm text-base-content/50">{item.quantity} Stück · {item.sizeMm}mm · {item.color}</p>
						</div>
						<p class="font-bold text-primary">{formatCents(item.lineTotalCents)}</p>
					</div>
				{/each}
			</div>
		</div>

		<div class="mt-6 text-center">
			<a href="/shop" class="btn btn-ghost">← Zurück zum Shop</a>
		</div>
	</div>
</div>
