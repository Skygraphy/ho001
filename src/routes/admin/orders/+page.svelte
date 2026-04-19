<script lang="ts">
	import { formatCents, formatDate } from '$lib/utils/pricing';

	let { data } = $props();

	const statusColors: Record<string, string> = {
		pending: 'badge-warning', paid: 'badge-info', processing: 'badge-primary',
		shipped: 'badge-accent', delivered: 'badge-success', cancelled: 'badge-error'
	};
	const statusLabels: Record<string, string> = {
		pending: 'Ausstehend', paid: 'Bezahlt', processing: 'Bearbeitung',
		shipped: 'Versendet', delivered: 'Zugestellt', cancelled: 'Storniert'
	};

	let filter = $state('all');
	const filtered = $derived(filter === 'all' ? data.orders : data.orders.filter(o => o.status === filter));
</script>

<svelte:head><title>Bestellungen – Admin</title></svelte:head>

<div class="p-8">
	<div class="flex items-center justify-between mb-8">
		<div>
			<h1 class="font-display font-bold text-3xl">Bestellungen</h1>
			<p class="text-base-content/60 mt-1">{data.orders.length} Bestellungen gesamt</p>
		</div>
	</div>

	<!-- Filter tabs -->
	<div class="tabs tabs-boxed mb-6 bg-base-200">
		{#each [
			{ key: 'all', label: 'Alle' },
			{ key: 'paid', label: 'Bezahlt' },
			{ key: 'processing', label: 'Bearbeitung' },
			{ key: 'shipped', label: 'Versendet' },
			{ key: 'delivered', label: 'Zugestellt' },
			{ key: 'cancelled', label: 'Storniert' }
		] as tab}
			<button onclick={() => filter = tab.key} class="tab {filter === tab.key ? 'tab-active' : ''}">{tab.label}</button>
		{/each}
	</div>

	<div class="glass-card overflow-hidden">
		<div class="overflow-x-auto">
			<table class="table">
				<thead>
					<tr>
						<th>Bestellnummer</th>
						<th>Kunde</th>
						<th>Positionen</th>
						<th>Gesamt</th>
						<th>Status</th>
						<th>Datum</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{#each filtered as order}
						<tr class="hover">
							<td class="font-mono text-primary text-sm">{order.orderNumber}</td>
							<td>
								<div>
									<p class="font-semibold text-sm">{order.customerName}</p>
									<p class="text-xs text-base-content/50">{order.customerEmail}</p>
								</div>
							</td>
							<td class="text-sm">{order.items.length} Pos.</td>
							<td class="font-bold">{formatCents(order.totalCents)}</td>
							<td><span class="badge {statusColors[order.status] ?? 'badge-neutral'} badge-sm">{statusLabels[order.status] ?? order.status}</span></td>
							<td class="text-sm text-base-content/60">{formatDate(order.createdAt)}</td>
							<td><a href="/admin/orders/{order.id}" class="btn btn-ghost btn-xs">Details</a></td>
						</tr>
					{:else}
						<tr><td colspan="7" class="text-center py-12 text-base-content/40">Keine Bestellungen gefunden</td></tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
