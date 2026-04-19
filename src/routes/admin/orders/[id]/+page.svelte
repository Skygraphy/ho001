<script lang="ts">
	import { enhance } from '$app/forms';
	import { formatCents, formatDate } from '$lib/utils/pricing';

	let { data, form } = $props();
	let { order } = data;

	let loading = $state(false);
	let selectedStatus = $state(order.status);

	const statusOptions = [
		{ value: 'pending', label: 'Ausstehend' },
		{ value: 'paid', label: 'Bezahlt' },
		{ value: 'processing', label: 'In Bearbeitung' },
		{ value: 'shipped', label: 'Versendet' },
		{ value: 'delivered', label: 'Zugestellt' },
		{ value: 'cancelled', label: 'Storniert' }
	];

	const statusColors: Record<string, string> = {
		pending: 'badge-warning', paid: 'badge-info', processing: 'badge-primary',
		shipped: 'badge-accent', delivered: 'badge-success', cancelled: 'badge-error'
	};
</script>

<svelte:head><title>Bestellung {order.orderNumber} – Admin</title></svelte:head>

<div class="p-8">
	<div class="flex items-center gap-4 mb-8">
		<a href="/admin/orders" class="btn btn-ghost btn-sm btn-circle">←</a>
		<div>
			<h1 class="font-display font-bold text-3xl">{order.orderNumber}</h1>
			<p class="text-base-content/60 mt-1">Bestellung vom {formatDate(order.createdAt)}</p>
		</div>
		<span class="badge {statusColors[order.status]} ml-2">{statusOptions.find(s => s.value === order.status)?.label}</span>
	</div>

	{#if form?.success}
		<div class="alert alert-success mb-6"><span>Status erfolgreich aktualisiert!</span></div>
	{/if}

	<div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
		<!-- Customer + Address -->
		<div class="space-y-6">
			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Kunde</h2>
				<p class="font-bold">{order.customerName}</p>
				<p class="text-sm text-base-content/60">{order.customerEmail}</p>
				{#if order.customerPhone}<p class="text-sm text-base-content/60">{order.customerPhone}</p>{/if}
			</div>

			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Lieferadresse</h2>
				<address class="text-sm not-italic leading-relaxed text-base-content/80">
					{order.shippingName}<br/>
					{order.shippingLine1}<br/>
					{#if order.shippingLine2}{order.shippingLine2}<br/>{/if}
					{order.shippingPostalCode} {order.shippingCity}<br/>
					{#if order.shippingState}{order.shippingState}<br/>{/if}
					{order.shippingCountry}
				</address>
			</div>

			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Zahlungsinfo</h2>
				<div class="text-sm space-y-2">
					<div class="flex justify-between"><span class="text-base-content/60">Zwischensumme</span><span>{formatCents(order.subtotalCents)}</span></div>
					<div class="flex justify-between"><span class="text-base-content/60">Versand</span><span class={order.shippingCents === 0 ? 'text-success' : ''}>{order.shippingCents === 0 ? 'Kostenlos' : formatCents(order.shippingCents)}</span></div>
					<div class="flex justify-between font-bold text-base border-t border-white/10 pt-2"><span>Gesamt</span><span class="text-primary">{formatCents(order.totalCents)}</span></div>
					{#if order.stripePaymentIntentId}
						<p class="text-xs text-base-content/30 mt-2 font-mono break-all">PI: {order.stripePaymentIntentId}</p>
					{/if}
				</div>
			</div>
		</div>

		<!-- Items + Status Update -->
		<div class="xl:col-span-2 space-y-6">
			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Bestellpositionen</h2>
				<div class="overflow-x-auto">
					<table class="table table-sm">
						<thead>
							<tr>
								<th>Modell</th>
								<th>Menge</th>
								<th>Größe</th>
								<th>Farbe</th>
								<th class="text-right">Preis</th>
							</tr>
						</thead>
						<tbody>
							{#each order.items as item}
								<tr>
									<td class="font-semibold">{item.modelName}</td>
									<td>{item.quantity} Stk.</td>
									<td>{item.sizeMm}mm</td>
									<td>{item.color}</td>
									<td class="text-right font-bold text-primary">{formatCents(item.lineTotalCents)}</td>
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>

			<div class="glass-card p-6">
				<h2 class="font-semibold mb-4">Status aktualisieren</h2>
				<form method="POST" action="?/updateStatus" use:enhance={() => {
					loading = true;
					return async ({ update }) => { loading = false; await update(); };
				}} class="space-y-4">
					<div class="form-control">
						<label class="label"><span class="label-text">Status</span></label>
						<select name="status" bind:value={selectedStatus} class="select select-bordered w-full">
							{#each statusOptions as opt}
								<option value={opt.value}>{opt.label}</option>
							{/each}
						</select>
					</div>

					{#if selectedStatus === 'shipped'}
						<div class="form-control">
							<label class="label"><span class="label-text">Tracking-Nummer</span></label>
							<input name="trackingNumber" type="text" value={order.trackingNumber ?? ''} class="input input-bordered" placeholder="1Z999AA10123456784" />
						</div>
						<div class="form-control">
							<label class="label"><span class="label-text">Tracking-URL</span></label>
							<input name="trackingUrl" type="url" value={order.trackingUrl ?? ''} class="input input-bordered" placeholder="https://..." />
						</div>
					{:else}
						<input type="hidden" name="trackingNumber" value={order.trackingNumber ?? ''} />
						<input type="hidden" name="trackingUrl" value={order.trackingUrl ?? ''} />
					{/if}

					<div class="form-control">
						<label class="label"><span class="label-text">Interne Notizen</span></label>
						<textarea name="notes" rows="3" class="textarea textarea-bordered w-full" placeholder="z.B. Sonderwunsch des Kunden...">{order.notes ?? ''}</textarea>
					</div>

					<button type="submit" disabled={loading} class="btn btn-primary w-full">
						{#if loading}<span class="loading loading-spinner"></span>{/if}
						Status speichern
					</button>
				</form>
			</div>
		</div>
	</div>
</div>
