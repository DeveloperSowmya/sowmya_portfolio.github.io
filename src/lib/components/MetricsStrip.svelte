<script lang="ts">
	import { metrics, secondaryStats } from '$lib/data/profile';
</script>

<section class="metrics-section" aria-label="Key production engineering metrics">
	<div class="container">
		<div class="metrics-grid">
			{#each metrics as item}
				<div class="metric-card {item.accent ?? 'emerald'}">
					<span class="metric-value">{item.value}</span>
					<span class="metric-label">{item.label}</span>
					<p class="metric-detail">{item.detail}</p>
				</div>
			{/each}
		</div>

		<div class="secondary-strip">
			{#each secondaryStats as stat}
				<div class="secondary-item">
					<span class="sec-val mono">{stat.value}</span>
					<span class="sec-label">{stat.label}</span>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.metrics-section {
		padding-block: 1.5rem 3.5rem;
		position: relative;
		z-index: 1;
	}

	.metrics-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	.metric-card {
		position: relative;
		padding: 1.45rem 1.35rem;
		border-radius: var(--radius-md);
		background: linear-gradient(180deg, rgba(20, 25, 35, 0.85), rgba(13, 16, 23, 0.92));
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
		overflow: hidden;
		transition: border-color var(--transition-fast), transform var(--transition-fast);
	}

	.metric-card::before {
		content: '';
		position: absolute;
		top: 0;
		left: 1.25rem;
		right: 1.25rem;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.5), transparent);
		opacity: 0.65;
	}

	.metric-card.gold::before {
		background: linear-gradient(90deg, transparent, rgba(212, 175, 99, 0.55), transparent);
	}

	.metric-card:hover {
		transform: translateY(-2px);
		border-color: var(--border-subtle);
	}

	.metric-value {
		font-family: var(--font-display);
		font-size: clamp(1.75rem, 3vw, 2.3rem);
		font-weight: 700;
		letter-spacing: -0.03em;
		color: var(--emerald-bright);
		line-height: 1.1;
	}

	.metric-card.gold .metric-value {
		color: var(--gold-bright);
	}

	.metric-label {
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--text-primary);
		margin-top: 0.15rem;
	}

	.metric-detail {
		font-size: 0.82rem;
		color: var(--text-muted);
		line-height: 1.5;
	}

	.secondary-strip {
		margin-top: 1rem;
		padding: 1rem 1.35rem;
		border-radius: var(--radius-md);
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid var(--border-hairline);
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	.secondary-item {
		display: flex;
		align-items: center;
		gap: 0.65rem;
	}

	.sec-val {
		font-size: 0.98rem;
		font-weight: 600;
		color: var(--text-primary);
		padding: 0.2rem 0.5rem;
		border-radius: 6px;
		background: rgba(255, 255, 255, 0.045);
		border: 1px solid var(--border-hairline);
		flex-shrink: 0;
	}

	.sec-label {
		font-size: 0.82rem;
		color: var(--text-secondary);
		line-height: 1.35;
	}

	@media (max-width: 980px) {
		.metrics-grid,
		.secondary-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 560px) {
		.metrics-grid,
		.secondary-strip {
			grid-template-columns: 1fr;
		}
	}
</style>
