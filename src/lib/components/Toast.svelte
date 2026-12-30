<script lang="ts">
	import { toasts } from '$lib/stores/toast';
	import { Check } from 'lucide-svelte';
</script>

{#if $toasts.length > 0}
	<div class="toast-stack" aria-live="polite" aria-atomic="true">
		{#each $toasts as toast (toast.id)}
			<div class="toast">
				<span class="toast-icon"><Check size={14} strokeWidth={2.5} /></span>
				<span>{toast.text}</span>
			</div>
		{/each}
	</div>
{/if}

<style>
	.toast-stack {
		position: fixed;
		bottom: 1.5rem;
		right: 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
		z-index: 200;
		pointer-events: none;
	}

	.toast {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		padding: 0.72rem 1rem;
		background: #141923;
		border: 1px solid rgba(16, 185, 129, 0.35);
		border-radius: var(--radius-sm);
		box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.75);
		color: var(--text-primary);
		font-size: 0.87rem;
		font-weight: 500;
		animation: toastIn 260ms var(--ease-out);
	}

	.toast-icon {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: var(--emerald-soft);
		color: var(--emerald-bright);
	}

	@keyframes toastIn {
		from {
			opacity: 0;
			transform: translateY(10px) scale(0.97);
		}
		to {
			opacity: 1;
			transform: translateY(0) scale(1);
		}
	}
</style>
