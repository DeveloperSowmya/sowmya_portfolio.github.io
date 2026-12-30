<script lang="ts">
	import { ChevronDown, Server, ArrowUpRight } from 'lucide-svelte';
	import { projects } from '$lib/data/profile';
	import { games } from '$lib/data/games';

	let expandedId = $state<string | null>(projects[0].id);

	function toggle(id: string) {
		expandedId = expandedId === id ? null : id;
	}

	function resolveGameTitle(slug: string): string {
		return games.find((g) => g.slug === slug)?.title ?? slug;
	}
</script>

<section class="section" id="projects">
	<div class="container">
		<div class="section-header">
			<span class="eyebrow">Selected Systems</span>
			<h2 class="section-title">Production platforms & engineering depth</h2>
			<p class="section-subtitle">
				Core backend platforms built end-to-end — from encrypted gaming engines and financial
				ledgers to zero-duplicate tournament automation.
			</p>
		</div>

		<div class="projects-list">
			{#each projects as project, i}
				{@const isOpen = expandedId === project.id}
				<article class="project-card" class:open={isOpen}>
					<div class="project-top">
						<div class="index-col">
							<span class="proj-num mono">0{i + 1}</span>
							{#if project.period}
								<span class="proj-period mono">{project.period}</span>
							{/if}
						</div>

						<div class="main-col">
							<h3 class="proj-title">{project.title}</h3>
							<p class="proj-tagline">{project.tagline}</p>
							<p class="proj-summary">{project.summary}</p>

							<div class="proj-metrics">
								{#each project.metrics as m}
									<div class="pm-item">
										<span class="pm-val">{m.value}</span>
										<span class="pm-lbl">{m.label}</span>
									</div>
								{/each}
							</div>

							<div class="proj-stack">
								{#each project.stack as s}
									<span class="chip">{s}</span>
								{/each}
							</div>
						</div>

						<div class="toggle-col">
							<button
								type="button"
								class="expand-btn mono"
								aria-expanded={isOpen}
								onclick={() => toggle(project.id)}
							>
								<span>{isOpen ? 'Hide Details' : 'Architecture'}</span>
								<ChevronDown size={15} class={isOpen ? 'rotated' : ''} />
							</button>
						</div>
					</div>

					{#if isOpen}
						<div class="project-details">
							<div class="details-grid">
								<div class="highlights-box">
									<h4 class="detail-heading mono">Key Deliverables</h4>
									<ul class="detail-list">
										{#each project.highlights as bullet}
											<li>{bullet}</li>
										{/each}
									</ul>
								</div>

								<div class="arch-box">
									<h4 class="detail-heading mono">
										<Server size={13} />
										<span>System Architecture</span>
									</h4>
									<p class="arch-text">{project.architectureNote}</p>

									{#if project.relatedGames && project.relatedGames.length > 0}
										<div class="related-games">
											<span class="related-label mono">Connected Games</span>
											<div class="related-links">
												{#each project.relatedGames as slug}
													<a href="/games/{slug}" class="related-pill mono">
														<span>{resolveGameTitle(slug)}</span>
														<ArrowUpRight size={12} />
													</a>
												{/each}
											</div>
										</div>
									{/if}
								</div>
							</div>
						</div>
					{/if}
				</article>
			{/each}
		</div>
	</div>
</section>

<style>
	.projects-list {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.project-card {
		border-radius: var(--radius-lg);
		background: linear-gradient(170deg, rgba(18, 22, 31, 0.92), rgba(11, 14, 20, 0.96));
		border: 1px solid var(--border-hairline);
		overflow: hidden;
		transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
	}

	.project-card:hover,
	.project-card.open {
		border-color: var(--border-subtle);
		box-shadow: var(--shadow-card);
	}

	.project-top {
		padding: clamp(1.4rem, 3vw, 2rem);
		display: grid;
		grid-template-columns: 120px minmax(0, 1fr) auto;
		gap: 1.5rem;
		align-items: start;
	}

	.index-col {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.proj-num {
		font-size: 1.5rem;
		font-weight: 600;
		color: var(--emerald-bright);
		line-height: 1;
	}

	.proj-period {
		font-size: 0.72rem;
		color: var(--text-muted);
	}

	.main-col {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.proj-title {
		font-size: clamp(1.3rem, 2.2vw, 1.6rem);
		font-weight: 600;
	}

	.proj-tagline {
		font-size: 1rem;
		font-weight: 500;
		color: var(--gold-bright);
	}

	.proj-summary {
		font-size: 0.94rem;
		color: var(--text-secondary);
		line-height: 1.65;
		max-width: 66ch;
	}

	.proj-metrics {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 2rem;
		padding-block: 0.5rem;
	}

	.pm-item {
		display: flex;
		flex-direction: column;
		gap: 0.1rem;
	}

	.pm-val {
		font-family: var(--font-display);
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.pm-lbl {
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.proj-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.expand-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.55rem 0.95rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border-subtle);
		font-size: 0.76rem;
		color: var(--text-primary);
		cursor: pointer;
		transition: background-color var(--transition-fast), border-color var(--transition-fast);
	}

	.expand-btn:hover {
		background: var(--emerald-soft);
		border-color: var(--border-accent);
		color: var(--emerald-bright);
	}

	.expand-btn :global(svg) {
		transition: transform var(--transition-fast);
	}

	.expand-btn :global(.rotated) {
		transform: rotate(180deg);
	}

	.project-details {
		border-top: 1px solid var(--border-hairline);
		background: rgba(7, 9, 13, 0.55);
		padding: clamp(1.35rem, 2.8vw, 1.85rem) clamp(1.4rem, 3vw, 2rem);
		animation: fadeInUp 280ms var(--ease-out);
	}

	.details-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
		gap: 2rem;
	}

	.detail-heading {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.74rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--emerald-bright);
		margin-bottom: 0.85rem;
	}

	.detail-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
	}

	.detail-list li {
		position: relative;
		padding-left: 1.1rem;
		font-size: 0.9rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.detail-list li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.62rem;
		width: 5px;
		height: 5px;
		border-radius: 50%;
		background: var(--emerald);
	}

	.arch-box {
		padding: 1.15rem 1.25rem;
		border-radius: var(--radius-md);
		background: rgba(255, 255, 255, 0.025);
		border: 1px solid var(--border-hairline);
	}

	.arch-text {
		font-size: 0.89rem;
		color: var(--text-secondary);
		line-height: 1.65;
	}

	.related-games {
		margin-top: 1.1rem;
		padding-top: 0.9rem;
		border-top: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.related-label {
		font-size: 0.69rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.related-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.related-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		font-size: 0.72rem;
		padding: 0.32rem 0.65rem;
		border-radius: var(--radius-pill);
		background: var(--emerald-soft);
		border: 1px solid rgba(16, 185, 129, 0.28);
		color: var(--emerald-bright);
		transition: background-color var(--transition-fast);
	}

	.related-pill:hover {
		background: rgba(16, 185, 129, 0.22);
	}

	@media (max-width: 860px) {
		.project-top {
			grid-template-columns: 1fr;
			gap: 1rem;
		}
		.details-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
