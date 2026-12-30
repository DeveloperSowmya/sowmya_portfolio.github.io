<script lang="ts">
	import { ArrowUpRight, Gamepad2, Copy, MapPin } from 'lucide-svelte';
	import { profile } from '$lib/data/profile';
	import { showToast } from '$lib/stores/toast';
	import ArchitectureDiagram from './ArchitectureDiagram.svelte';

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			showToast('Email copied to clipboard');
		} catch {
			showToast(profile.email);
		}
	}
</script>

<section class="hero" id="top">
	<div class="container hero-grid">
		<div class="hero-copy animate-in">
			<div class="hero-meta-row">
				<span class="chip chip-emerald">
					<span class="status-dot" aria-hidden="true"></span>
					{profile.availability}
				</span>
				<span class="location mono">
					<MapPin size={13} />
					{profile.location}
				</span>
			</div>

			<div class="identity">
				<p class="role-label mono">{profile.name} · {profile.role}</p>
				<h1 class="hero-title">
					Building <span class="accent-text">real-time</span> gaming backends at scale.
				</h1>
			</div>

			<p class="hero-sub">
				{profile.subheadline}
			</p>

			<div class="hero-stack">
				{#each ['Java 17/21', 'Spring Boot 3.x', 'Apache Kafka', 'WebSocket · AES-256', 'PostgreSQL', 'JWT / OAuth2'] as tag}
					<span class="chip">{tag}</span>
				{/each}
			</div>

			<div class="hero-cta">
				<a href="#games" class="btn btn-primary">
					<Gamepad2 size={17} />
					<span>Explore Games</span>
				</a>
				<a href="#projects" class="btn btn-secondary">
					<span>View Projects</span>
					<ArrowUpRight size={16} />
				</a>
				<button type="button" class="btn btn-ghost" onclick={copyEmail}>
					<Copy size={15} />
					<span>Copy Email</span>
				</button>
			</div>
		</div>

		<div class="hero-visual animate-in" style="animation-delay: 120ms;">
			<ArchitectureDiagram />
		</div>
	</div>
</section>

<style>
	.hero {
		padding-top: calc(var(--nav-height) + clamp(2.5rem, 6vw, 5.25rem));
		padding-bottom: clamp(3.25rem, 6vw, 4.75rem);
		position: relative;
		z-index: 1;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: minmax(0, 1.22fr) minmax(0, 0.92fr);
		gap: clamp(2.25rem, 5vw, 4.5rem);
		align-items: center;
	}

	.hero-copy {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
	}

	.hero-meta-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
	}

	.status-dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--emerald-bright);
		box-shadow: 0 0 8px var(--emerald-bright);
		animation: pulseDot 2s infinite ease-in-out;
	}

	.location {
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		font-size: 0.76rem;
		color: var(--text-muted);
	}

	.identity {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.role-label {
		font-size: 0.85rem;
		font-weight: 500;
		color: var(--gold-bright);
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.hero-title {
		font-size: clamp(2.45rem, 5.4vw, 4.15rem);
		font-weight: 700;
		letter-spacing: -0.036em;
		line-height: 1.04;
	}

	.accent-text {
		background: linear-gradient(120deg, var(--emerald-bright) 10%, var(--gold-bright) 95%);
		-webkit-background-clip: text;
		background-clip: text;
		color: transparent;
	}

	.hero-sub {
		font-size: clamp(1rem, 1.45vw, 1.12rem);
		color: var(--text-secondary);
		line-height: 1.68;
		max-width: 58ch;
	}

	.hero-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem;
		padding-top: 0.35rem;
	}

	.hero-visual {
		width: 100%;
		max-width: 470px;
		justify-self: end;
	}

	@media (max-width: 960px) {
		.hero-grid {
			grid-template-columns: 1fr;
		}
		.hero-visual {
			justify-self: stretch;
			max-width: 540px;
		}
	}
</style>
