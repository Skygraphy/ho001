<script lang="ts">
	import { page } from '$app/stores';
	import { enhance } from '$app/forms';

	let { children, data } = $props();

	const isActive = (path: string) => $page.url.pathname === path || $page.url.pathname.startsWith(path + '/');
</script>

{#if !$page.url.pathname.includes('/admin/login')}
<div class="min-h-screen flex bg-base-100">
	<!-- Sidebar -->
	<aside class="w-64 flex-shrink-0 bg-base-200 border-r border-white/5 flex flex-col">
		<div class="p-6 border-b border-white/5">
			<div class="flex items-center gap-3">
				<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
					<svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
					</svg>
				</div>
				<div>
					<p class="font-display font-bold text-sm">PrintForge</p>
					<p class="text-xs text-base-content/40">Admin Panel</p>
				</div>
			</div>
		</div>

		<nav class="flex-1 p-4 space-y-1">
			{#each [
				{ href: '/admin', label: 'Dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
				{ href: '/admin/models', label: 'Modelle', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
				{ href: '/admin/orders', label: 'Bestellungen', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' }
			] as item}
				<a href={item.href} class="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors {isActive(item.href) ? 'bg-primary/20 text-primary' : 'text-base-content/60 hover:bg-base-300 hover:text-base-content'}">
					<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={item.icon} />
					</svg>
					<span class="text-sm font-medium">{item.label}</span>
				</a>
			{/each}
		</nav>

		<div class="p-4 border-t border-white/5">
			<a href="/" class="flex items-center gap-2 text-xs text-base-content/40 hover:text-base-content transition-colors mb-2">
				← Zur Website
			</a>
			<form method="POST" action="/admin/logout">
				<button type="submit" class="btn btn-ghost btn-xs w-full justify-start text-error">Abmelden</button>
			</form>
		</div>
	</aside>

	<!-- Main Content -->
	<main class="flex-1 overflow-auto">
		{@render children()}
	</main>
</div>
{:else}
	{@render children()}
{/if}
