<script lang="ts">
	import { ArrowUpRight, Zap, Activity, Layers } from 'lucide-svelte';
	import { games, gameCategories, type GameCategory, type GameItem } from '$lib/data/games';

	let activeCategory = $state<'All Games' | GameCategory>('All Games');

	const filteredGames = $derived(
		activeCategory === 'All Games' ? games : games.filter((g) => g.category === activeCategory)
	);

	function getGameHref(game: GameItem): string {
		if (game.openExternalDirectly && game.liveUrl) {
			return game.liveUrl;
		}
		return `/games/${game.slug}`;
	}

	function isExternal(game: GameItem): boolean {
		return Boolean(game.openExternalDirectly && game.liveUrl);
	}
</script>

<section class="section" id="games">
	<div class="container">
		<div class="games-header">
			<div class="section-header" style="margin-bottom: 0;">
				<span class="eyebrow">Real-Time Gaming Showcase</span>
				<h2 class="section-title">Games powered by my backend</h2>
				<p class="section-subtitle">
					Select any game to inspect its real-time WebSocket flow, Kafka settlement events, and
					interactive round simulator. Built among 20+ production titles with sub-100 ms peak
					response times.
				</p>
			</div>

			<div class="filter-bar" role="tablist" aria-label="Filter games by category">
				{#each gameCategories as cat}
					<button
						type="button"
						role="tab"
						aria-selected={activeCategory === cat}
						class="filter-pill"
						class:active={activeCategory === cat}
						onclick={() => (activeCategory = cat)}
					>
						{cat}
					</button>
				{/each}
			</div>
		</div>

		<div class="games-grid">
			{#each filteredGames as game, idx (game.slug)}
				<a
					href={getGameHref(game)}
					target={isExternal(game) ? '_blank' : undefined}
					rel={isExternal(game) ? 'noopener noreferrer' : undefined}
					class="game-card {game.accent}"
					class:featured={idx === 0 && activeCategory === 'All Games'}
				>
					<div class="media-wrap">
						<img
							src={game.image}
							alt={game.imageAlt}
							loading={idx < 2 ? 'eager' : 'lazy'}
							class="game-img"
						/>
						<div class="media-scrim" aria-hidden="true"></div>

						<div class="media-top-badges">
							<span class="cat-badge mono">{game.category}</span>
							<span class="latency-badge mono">
								<Zap size={11} />
								{game.latency}
							</span>
						</div>

						<div class="hover-cta mono">
							<span>{isExternal(game) ? 'Launch Game' : 'Open Game Details'}</span>
							<ArrowUpRight size={15} />
						</div>
					</div>

					<div class="card-body">
						<div class="card-heading">
							<div>
								<span class="short-tag mono">{game.shortTag}</span>
								<h3 class="game-title">{game.title}</h3>
							</div>
							<span class="arrow-box" aria-hidden="true">
								<ArrowUpRight size={18} />
							</span>
						</div>

						<p class="game-summary">{game.summary}</p>

						<div class="card-meta">
							<span class="meta-item mono">
								<Activity size={13} />
								{game.throughput}
							</span>
							<span class="meta-item mono">
								<Layers size={13} />
								{game.status}
							</span>
						</div>

						<div class="tag-row">
							{#each game.stack.slice(0, 4) as tech}
								<span class="mini-tag mono">{tech}</span>
							{/each}
						</div>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<style>
	.games-header {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 2rem;
		margin-bottom: clamp(2.25rem, 4vw, 3rem);
		flex-wrap: wrap;
	}

	.filter-bar {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.35rem;
		padding: 0.3rem;
		border-radius: var(--radius-pill);
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid var(--border-hairline);
	}

	.filter-pill {
		padding: 0.48rem 1rem;
		border-radius: var(--radius-pill);
		background: transparent;
		border: none;
		font-size: 0.84rem;
		font-weight: 500;
		color: var(--text-secondary);
		cursor: pointer;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast);
	}

	.filter-pill:hover {
		color: var(--text-primary);
	}

	.filter-pill.active {
		background: var(--emerald-soft);
		color: var(--emerald-bright);
		box-shadow: inset 0 0 0 1px rgba(16, 185, 129, 0.35);
	}

	.games-grid {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 1.35rem;
	}

	.game-card {
		grid-column: span 2;
		display: flex;
		flex-direction: column;
		border-radius: var(--radius-lg);
		background: linear-gradient(170deg, rgba(19, 24, 34, 0.94), rgba(11, 14, 21, 0.98));
		border: 1px solid var(--border-hairline);
		overflow: hidden;
		box-shadow: var(--shadow-card);
		transition:
			transform var(--transition-med),
			border-color var(--transition-med),
			box-shadow var(--transition-med);
		animation: fadeInUp 0.45s var(--ease-out) both;
	}

	/* First card + second card make a sleek 2-up featured row, then 3-up below */
	.game-card.featured {
		grid-column: span 3;
	}

	.games-grid:has(.featured) .game-card:nth-child(2) {
		grid-column: span 3;
	}

	.game-card:hover {
		transform: translateY(-5px);
		border-color: var(--border-accent);
		box-shadow: var(--shadow-glow-emerald);
	}

	.game-card.gold:hover {
		border-color: var(--border-gold);
		box-shadow: var(--shadow-glow-gold);
	}

	.media-wrap {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		background: #0a0d13;
	}

	.game-card.featured .media-wrap,
	.games-grid:has(.featured) .game-card:nth-child(2) .media-wrap {
		aspect-ratio: 16 / 9;
	}

	.game-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.65s var(--ease-out);
	}

	.game-card:hover .game-img {
		transform: scale(1.06);
	}

	.media-scrim {
		position: absolute;
		inset: 0;
		background:
			linear-gradient(180deg, rgba(8, 10, 14, 0.35) 0%, transparent 40%, rgba(11, 14, 21, 0.92) 100%);
		pointer-events: none;
	}

	.media-top-badges {
		position: absolute;
		top: 0.9rem;
		left: 0.9rem;
		right: 0.9rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.cat-badge {
		font-size: 0.69rem;
		padding: 0.28rem 0.65rem;
		border-radius: var(--radius-pill);
		background: rgba(8, 10, 14, 0.72);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(255, 255, 255, 0.14);
		color: var(--text-primary);
	}

	.latency-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.28rem;
		font-size: 0.69rem;
		padding: 0.28rem 0.62rem;
		border-radius: var(--radius-pill);
		background: rgba(8, 10, 14, 0.76);
		backdrop-filter: blur(10px);
		border: 1px solid rgba(16, 185, 129, 0.35);
		color: var(--emerald-bright);
	}

	.game-card.gold .latency-badge {
		border-color: rgba(212, 175, 99, 0.4);
		color: var(--gold-bright);
	}

	.hover-cta {
		position: absolute;
		bottom: 0.9rem;
		right: 0.9rem;
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.72rem;
		font-weight: 500;
		padding: 0.38rem 0.78rem;
		border-radius: var(--radius-pill);
		background: rgba(16, 185, 129, 0.92);
		color: #04130d;
		opacity: 0;
		transform: translateY(6px);
		transition: opacity var(--transition-fast), transform var(--transition-fast);
	}

	.game-card.gold .hover-cta {
		background: rgba(212, 175, 99, 0.94);
		color: #161106;
	}

	.game-card:hover .hover-cta {
		opacity: 1;
		transform: translateY(0);
	}

	.card-body {
		padding: 1.3rem 1.35rem 1.4rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		flex: 1;
	}

	.card-heading {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.short-tag {
		display: block;
		font-size: 0.71rem;
		color: var(--emerald-bright);
		text-transform: uppercase;
		letter-spacing: 0.08em;
		margin-bottom: 0.25rem;
	}

	.game-card.gold .short-tag {
		color: var(--gold-bright);
	}

	.game-title {
		font-size: 1.28rem;
		font-weight: 600;
		letter-spacing: -0.025em;
	}

	.arrow-box {
		width: 34px;
		height: 34px;
		border-radius: 9px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border-hairline);
		color: var(--text-secondary);
		flex-shrink: 0;
		transition:
			background-color var(--transition-fast),
			color var(--transition-fast),
			border-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.game-card:hover .arrow-box {
		background: var(--emerald-soft);
		border-color: var(--border-accent);
		color: var(--emerald-bright);
		transform: translate(2px, -2px);
	}

	.game-card.gold:hover .arrow-box {
		background: var(--gold-soft);
		border-color: var(--border-gold);
		color: var(--gold-bright);
	}

	.game-summary {
		font-size: 0.9rem;
		color: var(--text-secondary);
		line-height: 1.58;
	}

	.card-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.15rem;
		padding-top: 0.25rem;
		margin-top: auto;
	}

	.meta-item {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.72rem;
		color: var(--text-muted);
	}

	.tag-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		padding-top: 0.75rem;
		border-top: 1px solid var(--border-hairline);
	}

	.mini-tag {
		font-size: 0.69rem;
		padding: 0.22rem 0.52rem;
		border-radius: 5px;
		background: rgba(255, 255, 255, 0.032);
		border: 1px solid var(--border-hairline);
		color: var(--text-secondary);
	}

	@media (max-width: 1024px) {
		.game-card,
		.game-card.featured,
		.games-grid:has(.featured) .game-card:nth-child(2) {
			grid-column: span 3;
		}
	}

	@media (max-width: 680px) {
		.games-grid {
			grid-template-columns: 1fr;
		}
		.game-card,
		.game-card.featured,
		.games-grid:has(.featured) .game-card:nth-child(2) {
			grid-column: span 1;
		}
	}
</style>
