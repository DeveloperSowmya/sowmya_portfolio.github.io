<script lang="ts">
	import {
		ArrowLeft,
		ArrowRight,
		ArrowUpRight,
		ExternalLink,
		Zap,
		Activity,
		CheckCircle2,
		ShieldCheck
	} from 'lucide-svelte';
	import GameSimulator from '$lib/components/GameSimulator.svelte';
	import { showToast } from '$lib/stores/toast';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const game = $derived(data.game);
	const prev = $derived(data.prev);
	const next = $derived(data.next);

	function handleMissingUrl() {
		showToast('Live game URL can be linked anytime in src/lib/data/games.ts');
	}
</script>

<svelte:head>
	<title>{game.title} — B. Sowmya Portfolio</title>
	<meta name="description" content={game.summary} />
</svelte:head>

<article class="game-page">
	<div class="container">
		<a href="/#games" class="back-link mono">
			<ArrowLeft size={15} />
			<span>Back to All Games</span>
		</a>

		<!-- Hero Showcase Banner -->
		<header class="game-hero {game.accent}">
			<div class="hero-media">
				<img src={game.image} alt={game.imageAlt} class="banner-img" />
				<div class="banner-overlay" aria-hidden="true"></div>
			</div>

			<div class="hero-content">
				<div class="badge-row">
					<span class="chip {game.accent === 'gold' ? 'chip-gold' : 'chip-emerald'}">
						{game.category}
					</span>
					<span class="chip">
						<Zap size={12} />
						{game.latency}
					</span>
					<span class="chip">
						<Activity size={12} />
						{game.throughput}
					</span>
				</div>

				<h1 class="page-title">{game.title}</h1>
				<p class="page-tagline">{game.shortTag}</p>
				<p class="page-lead">{game.description}</p>

				<div class="hero-actions">
					{#if game.liveUrl}
						<a
							href={game.liveUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="btn {game.accent === 'gold' ? 'btn-gold' : 'btn-primary'}"
						>
							<ExternalLink size={16} />
							<span>Launch Live Game</span>
						</a>
					{:else}
						<button
							type="button"
							class="btn {game.accent === 'gold' ? 'btn-gold' : 'btn-primary'}"
							onclick={handleMissingUrl}
						>
							<ShieldCheck size={16} />
							<span>Enterprise Backend Showcase</span>
						</button>
					{/if}
					<a href="#simulator" class="btn btn-secondary">
						<span>Inspect Live Pipeline</span>
						<ArrowUpRight size={15} />
					</a>
				</div>
			</div>
		</header>

		<!-- Spec Cards Strip -->
		<section class="specs-strip" aria-label="Game technical specifications">
			{#each game.specs as spec}
				<div class="spec-card">
					<span class="spec-label mono">{spec.label}</span>
					<span class="spec-value">{spec.value}</span>
				</div>
			{/each}
		</section>

		<!-- Engineering Highlights + Stack -->
		<section class="details-section">
			<div class="highlights-panel">
				<span class="eyebrow">Engineering Breakdown</span>
				<h2 class="panel-title">How this game runs in production</h2>
				<ul class="hl-list">
					{#each game.highlights as item}
						<li>
							<span class="hl-icon"><CheckCircle2 size={16} /></span>
							<span>{item}</span>
						</li>
					{/each}
				</ul>
			</div>

			<aside class="stack-panel">
				<span class="stack-kicker mono">Core Stack</span>
				<div class="stack-list">
					{#each game.stack as tech}
						<span class="chip">{tech}</span>
					{/each}
				</div>

				<div class="channel-info">
					<div class="ci-row">
						<span class="ci-lbl mono">WebSocket Endpoint</span>
						<code class="ci-val mono">{game.wsChannel}</code>
					</div>
					<div class="ci-row">
						<span class="ci-lbl mono">Kafka Topic</span>
						<code class="ci-val mono">{game.kafkaTopic}</code>
					</div>
				</div>
			</aside>
		</section>

		<!-- Interactive Backend Round Simulator -->
		<section class="simulator-section" id="simulator">
			<div class="section-header" style="margin-bottom: 1.5rem;">
				<span class="eyebrow">Interactive Trace</span>
				<h2 class="section-title">Sub-100 ms backend round flow</h2>
				<p class="section-subtitle">
					Hit <strong>Simulate Round</strong> to step through how a single action flows from
					AES-256 WebSocket ingress through wallet safety checks and Kafka audit settlement, or
					switch tabs to inspect sample payloads.
				</p>
			</div>

			<GameSimulator {game} />
		</section>

		<!-- Prev / Next Game Navigation -->
		<nav class="adjacent-nav" aria-label="Adjacent games">
			<a href="/games/{prev.slug}" class="adj-card">
				<img src={prev.image} alt={prev.imageAlt} class="adj-thumb" />
				<div class="adj-copy">
					<span class="adj-dir mono">
						<ArrowLeft size={12} />
						Previous Game
					</span>
					<span class="adj-title">{prev.title}</span>
				</div>
			</a>

			<a href="/games/{next.slug}" class="adj-card next">
				<div class="adj-copy">
					<span class="adj-dir mono">
						Next Game
						<ArrowRight size={12} />
					</span>
					<span class="adj-title">{next.title}</span>
				</div>
				<img src={next.image} alt={next.imageAlt} class="adj-thumb" />
			</a>
		</nav>
	</div>
</article>

<style>
	.game-page {
		padding-top: calc(var(--nav-height) + 2rem);
		padding-bottom: 5rem;
		position: relative;
		z-index: 1;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.48rem;
		font-size: 0.78rem;
		color: var(--text-secondary);
		padding: 0.45rem 0.8rem;
		border-radius: var(--radius-pill);
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid var(--border-hairline);
		margin-bottom: 1.5rem;
		transition: color var(--transition-fast), border-color var(--transition-fast);
	}

	.back-link:hover {
		color: var(--emerald-bright);
		border-color: var(--border-accent);
	}

	.game-hero {
		position: relative;
		border-radius: 26px;
		overflow: hidden;
		border: 1px solid var(--border-subtle);
		background: #0c0f16;
		box-shadow: var(--shadow-card);
		display: grid;
		grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
		min-height: 410px;
	}

	.game-hero.gold {
		border-color: rgba(212, 175, 99, 0.28);
	}

	.hero-media {
		position: relative;
		order: 2;
		min-height: 300px;
		overflow: hidden;
	}

	.banner-img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.banner-overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(90deg, #0c0f16 0%, rgba(12, 15, 22, 0.35) 38%, transparent 100%);
	}

	.hero-content {
		order: 1;
		padding: clamp(1.85rem, 4vw, 3rem);
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 1.05rem;
		position: relative;
		z-index: 2;
	}

	.badge-row {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.page-title {
		font-size: clamp(2rem, 4.2vw, 3.15rem);
		font-weight: 700;
		line-height: 1.06;
	}

	.page-tagline {
		font-family: var(--font-mono);
		font-size: 0.84rem;
		color: var(--emerald-bright);
		text-transform: uppercase;
		letter-spacing: 0.08em;
	}

	.game-hero.gold .page-tagline {
		color: var(--gold-bright);
	}

	.page-lead {
		font-size: 0.98rem;
		color: var(--text-secondary);
		line-height: 1.66;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		padding-top: 0.5rem;
	}

	.specs-strip {
		margin-top: 1.35rem;
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 1rem;
	}

	.spec-card {
		padding: 1.15rem 1.2rem;
		border-radius: var(--radius-md);
		background: linear-gradient(180deg, rgba(18, 22, 31, 0.9), rgba(11, 14, 20, 0.95));
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
	}

	.spec-label {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.spec-value {
		font-family: var(--font-display);
		font-size: 1.05rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.details-section {
		margin-top: 3.5rem;
		display: grid;
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
		gap: 1.75rem;
		align-items: start;
	}

	.highlights-panel,
	.stack-panel {
		padding: clamp(1.5rem, 3vw, 2rem);
		border-radius: var(--radius-lg);
		background: linear-gradient(170deg, rgba(18, 22, 31, 0.9), rgba(11, 14, 20, 0.96));
		border: 1px solid var(--border-hairline);
	}

	.panel-title {
		font-size: 1.55rem;
		margin-top: 0.55rem;
		margin-bottom: 1.25rem;
	}

	.hl-list {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.95rem;
	}

	.hl-list li {
		display: grid;
		grid-template-columns: 22px minmax(0, 1fr);
		gap: 0.7rem;
		align-items: start;
		font-size: 0.94rem;
		color: var(--text-secondary);
		line-height: 1.62;
	}

	.hl-icon {
		color: var(--emerald-bright);
		margin-top: 0.18rem;
	}

	.stack-panel {
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.stack-kicker {
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--gold-bright);
	}

	.stack-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.channel-info {
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border-hairline);
	}

	.ci-row {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.ci-lbl {
		font-size: 0.67rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.ci-val {
		font-size: 0.76rem;
		color: var(--emerald-bright);
		background: #070a0f;
		padding: 0.5rem 0.7rem;
		border-radius: 7px;
		border: 1px solid var(--border-hairline);
		word-break: break-all;
	}

	.simulator-section {
		margin-top: 4rem;
		scroll-margin-top: calc(var(--nav-height) + 1rem);
	}

	.adjacent-nav {
		margin-top: 4rem;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 1.15rem;
	}

	.adj-card {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.85rem;
		border-radius: var(--radius-md);
		background: rgba(18, 22, 31, 0.85);
		border: 1px solid var(--border-hairline);
		transition: border-color var(--transition-fast), transform var(--transition-fast);
	}

	.adj-card.next {
		justify-content: flex-end;
		text-align: right;
	}

	.adj-card:hover {
		border-color: var(--border-accent);
		transform: translateY(-2px);
	}

	.adj-thumb {
		width: 96px;
		height: 60px;
		border-radius: 8px;
		object-fit: cover;
		flex-shrink: 0;
	}

	.adj-copy {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.adj-dir {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		font-size: 0.69rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.adj-card.next .adj-dir {
		justify-content: flex-end;
	}

	.adj-title {
		font-family: var(--font-display);
		font-size: 1rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	@media (max-width: 940px) {
		.game-hero {
			grid-template-columns: 1fr;
		}
		.hero-media {
			order: 1;
			aspect-ratio: 16 / 9;
			min-height: 0;
		}
		.banner-overlay {
			background: linear-gradient(0deg, #0c0f16 0%, transparent 60%);
		}
		.hero-content {
			order: 2;
		}
		.specs-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		.details-section {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.specs-strip,
		.adjacent-nav {
			grid-template-columns: 1fr;
		}
		.adj-card.next {
			flex-direction: row-reverse;
			justify-content: flex-end;
			text-align: left;
		}
		.adj-card.next .adj-dir {
			justify-content: flex-start;
		}
	}
</style>
