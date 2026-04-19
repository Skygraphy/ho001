<script lang="ts">
	import { cart } from '$lib/stores/cart.svelte';
	import { page } from '$app/stores';
	import CartDrawer from '$lib/components/cart/CartDrawer.svelte';

	let cartOpen = $state(false);
	let mobileOpen = $state(false);

	const isActive = (path: string) => $page.url.pathname === path;
</script>

<div class="navbar bg-base-200/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
	<div class="container-max w-full flex items-center">
		<!-- Logo -->
		<div class="flex-1">
			<a href="/" class="flex items-center gap-2 group">
				<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
					<svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
					</svg>
				</div>
				<span class="font-display font-bold text-xl text-base-content group-hover:text-primary transition-colors">PrintForge</span>
			</a>
		</div>

		<!-- Desktop Nav -->
		<div class="hidden md:flex items-center gap-6">
			<a href="/" class="text-sm font-medium transition-colors {isActive('/') ? 'text-primary' : 'text-base-content/70 hover:text-base-content'}">Start</a>
			<a href="/shop" class="text-sm font-medium transition-colors {isActive('/shop') ? 'text-primary' : 'text-base-content/70 hover:text-base-content'}">Shop</a>
			<a href="/#features" class="text-sm font-medium text-base-content/70 hover:text-base-content transition-colors">Über uns</a>
			<a href="/#contact" class="text-sm font-medium text-base-content/70 hover:text-base-content transition-colors">Kontakt</a>
		</div>

		<!-- Cart + Mobile -->
		<div class="flex-1 flex justify-end items-center gap-2">
			<button
				onclick={() => { cart.load(); cartOpen = true; }}
				class="btn btn-ghost btn-circle relative"
				aria-label="Warenkorb"
			>
				<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
				</svg>
				{#if cart.count > 0}
					<span class="badge badge-primary badge-sm absolute -top-1 -right-1">{cart.count}</span>
				{/if}
			</button>

			<!-- Mobile hamburger -->
			<button class="btn btn-ghost btn-circle md:hidden" onclick={() => mobileOpen = !mobileOpen} aria-label="Menü öffnen">
				<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
				</svg>
			</button>
		</div>
	</div>

	<!-- Mobile Menu -->
	{#if mobileOpen}
		<div class="md:hidden w-full border-t border-white/5 bg-base-200 px-4 pb-4">
			<nav class="flex flex-col gap-2 pt-4">
				<a href="/" onclick={() => mobileOpen = false} class="py-2 px-3 rounded-lg hover:bg-base-300 transition-colors">Start</a>
				<a href="/shop" onclick={() => mobileOpen = false} class="py-2 px-3 rounded-lg hover:bg-base-300 transition-colors">Shop</a>
				<a href="/#features" onclick={() => mobileOpen = false} class="py-2 px-3 rounded-lg hover:bg-base-300 transition-colors">Über uns</a>
			</nav>
		</div>
	{/if}
</div>

<CartDrawer bind:open={cartOpen} />
