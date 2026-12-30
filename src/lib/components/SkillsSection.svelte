<script lang="ts">
	import { skillGroups } from '$lib/data/profile';
</script>

<section class="section" id="skills">
	<div class="container">
		<div class="section-header">
			<span class="eyebrow">Technical Stack</span>
			<h2 class="section-title">Tools & disciplines I work with daily</h2>
			<p class="section-subtitle">
				Focused on resilient JVM backends, event-driven architecture, encrypted real-time
				protocols, and measurable PostgreSQL performance.
			</p>
		</div>

		<div class="skills-grid">
			{#each skillGroups as group}
				<div class="skill-card {group.accent ?? 'neutral'}">
					<div class="card-top">
						<h3 class="group-name">{group.category}</h3>
						<span class="group-code mono">{group.code}</span>
					</div>
					<div class="skill-tags">
						{#each group.items as item}
							<span class="skill-pill">{item}</span>
						{/each}
					</div>
				</div>
			{/each}
		</div>
	</div>
</section>

<style>
	.skills-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1.15rem;
	}

	.skill-card {
		padding: 1.35rem 1.35rem 1.45rem;
		border-radius: var(--radius-md);
		background: linear-gradient(175deg, rgba(18, 22, 31, 0.9), rgba(11, 14, 20, 0.95));
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 1rem;
		transition: border-color var(--transition-fast), transform var(--transition-fast);
	}

	.skill-card:hover {
		transform: translateY(-2px);
		border-color: var(--border-subtle);
	}

	.skill-card.emerald:hover {
		border-color: var(--border-accent);
	}

	.skill-card.gold:hover {
		border-color: var(--border-gold);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding-bottom: 0.75rem;
		border-bottom: 1px solid var(--border-hairline);
	}

	.group-name {
		font-size: 1rem;
		font-weight: 600;
	}

	.group-code {
		font-size: 0.66rem;
		padding: 0.18rem 0.45rem;
		border-radius: 5px;
		background: rgba(255, 255, 255, 0.04);
		color: var(--text-muted);
		letter-spacing: 0.06em;
	}

	.skill-card.emerald .group-code {
		color: var(--emerald-bright);
		background: var(--emerald-soft);
	}

	.skill-card.gold .group-code {
		color: var(--gold-bright);
		background: var(--gold-soft);
	}

	.skill-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.48rem;
	}

	.skill-pill {
		padding: 0.34rem 0.68rem;
		border-radius: 7px;
		font-size: 0.81rem;
		color: var(--text-secondary);
		background: rgba(255, 255, 255, 0.032);
		border: 1px solid var(--border-hairline);
		transition: color var(--transition-fast), border-color var(--transition-fast);
	}

	.skill-card:hover .skill-pill {
		color: var(--text-primary);
	}

	@media (max-width: 960px) {
		.skills-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}

	@media (max-width: 600px) {
		.skills-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
