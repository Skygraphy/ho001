<script lang="ts">
	import { toast } from '$lib/stores/toast.svelte';

	const icons = {
		success: '✓',
		error: '✕',
		info: 'ℹ',
		warning: '⚠'
	};

	const styles = {
		success: 'alert-success',
		error: 'alert-error',
		info: 'alert-info',
		warning: 'alert-warning'
	};
</script>

<div class="toast toast-top toast-end z-[9999] gap-2">
	{#each toast.toasts as t (t.id)}
		<div class="alert {styles[t.type]} shadow-lg animate-slide-up flex items-center gap-3 min-w-64 max-w-sm">
			<span class="text-lg font-bold">{icons[t.type]}</span>
			<span class="text-sm font-medium">{t.message}</span>
			<button onclick={() => toast.remove(t.id)} class="btn btn-ghost btn-xs ml-auto">✕</button>
		</div>
	{/each}
</div>
