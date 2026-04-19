<script lang="ts">
	import { formatCents, formatDate } from '$lib/utils/pricing';

	let { data } = $props();
	let { stats, recentOrders } = data;

	const statusColors: Record<string, string> = {
		pending: 'badge-warning',
		paid: 'badge-info',
		processing: 'badge-primary',
		shipped: 'badge-accent',
		delivered: 'badge-success',
		cancelled: 'badge-error'
	};
	const statusLabels: Record<string, string> = {
		pending: 'Ausstehend', paid: 'Bezahlt', processing: 'Bearbeitung',
		shipped: 'Versendet', delivered: 'Zugestellt', cancelled: 'Storniert'
	};
</script>

<svelte:head><title>Admin Dashboard – PrintForge</title></svelte:head>

<div class="p-8">
	<div class="mb-8">
		<h1 class="font-display font-bold text-3xl">Dashboard</h1>
		<p class="text-base-content/60 mt-1">Willkommen zurück!</p>
	</div>

	<!-- Stats -->
	<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
		{#each [
			{ label: 'Gesamtbestellungen', value: stats.totalOrders.toString(), icon: '📦', color: 'text-primary' },
			{ label: 'Bezahlte Bestellungen', value: stats.paidOrders.toString(), icon: '✅', color: 'text-success' },
			{ label: 'Umsatz', value: formatCents(stats.revenueCents), icon: '💰', color: 'text-secondary' },
			{ label: 'Aktive Modelle', value: stats.modelCount.toString(), icon: '🖨️', color: 'text-accent' }
		] as stat}
			<div class="glass-card p-6">
				<div class="flex items-center justify-between mb-3">
					<span class="text-2xl">{stat.icon}</span>
				</div>
				<p class="text-3xl font-display font-bold {stat.color}">{stat.value}</p>
				<p class="text-sm text-base-content/60 mt-1">{stat.label}</p>
			</div>
		{/each}
	</div>

	<!-- Quick Actions -->
	<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
		<a href="/admin/models/new" class="btn btn-primary gap-2">
			<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
			</svg>
			Neues Modell erstellen
		</a>
		<a href="/admin/orders" class="btn btn-outline gap-2">
			<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
			</svg>
			Alle Bestellungen
		</a>
		<a href="/admin/models" class="btn btn-outline gap-2">
			Modelle verwalten
		</a>
	</div>

	<!-- Recent Orders -->
	<div class="glass-card">
		<div class="p-6 border-b border-white/5 flex items-center justify-between">
			<h2 class="font-display font-bold text-xl">Neueste Bestellungen</h2>
			<a href="/admin/orders" class="btn btn-ghost btn-sm">Alle →</a>
		</div>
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
					{#each recentOrders as order}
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
						<tr><td colspan="7" class="text-center text-base-content/40 py-8">Noch keine Bestellungen</td></tr>
					{/each}
				</tbody>
			</table>
		</div>
	</div>
</div>
