<script lang="ts">
	import '../app.css';
	import Navbar from '$lib/components/layout/Navbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import Toast from '$lib/components/ui/Toast.svelte';
	import { page } from '$app/stores';

	let { children } = $props();

	const isAdmin = $derived($page.url.pathname.startsWith('/admin'));
</script>

<svelte:head>
	<title>PrintForge – Premium 3D-Druckmodelle</title>
</svelte:head>

{#if !isAdmin}
	<Navbar />
{/if}

<main>
	{@render children()}
</main>

{#if !isAdmin}
	<Footer />
{/if}

<Toast />
