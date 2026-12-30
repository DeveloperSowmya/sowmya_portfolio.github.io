<script lang="ts">
	import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-svelte';
	import { experience, profile } from '$lib/data/profile';
</script>

<section class="section" id="experience">
	<div class="container">
		<div class="section-header">
			<span class="eyebrow">Experience & Education</span>
			<h2 class="section-title">Four years shipping mission-critical systems</h2>
			<p class="section-subtitle">
				Full-lifecycle backend engineering across microservices, event streaming, database tuning,
				and zero-downtime release pipelines.
			</p>
		</div>

		<div class="exp-layout">
			<div class="exp-main">
				{#each experience as item}
					<article class="exp-card">
						<div class="exp-head">
							<div class="exp-icon">
								<Briefcase size={19} />
							</div>
							<div class="exp-title-group">
								<div class="exp-role-row">
									<h3 class="exp-role">{item.role}</h3>
									<span class="chip chip-emerald">{item.duration}</span>
								</div>
								<p class="exp-company">{item.company}</p>
								<div class="exp-meta mono">
									<span>
										<MapPin size={12} />
										{item.location}
									</span>
									<span>
										<Calendar size={12} />
										{item.period}
									</span>
								</div>
							</div>
						</div>

						<div class="highlight-grid">
							{#each item.highlights as h}
								<div class="highlight-item">
									<div class="h-top">
										<span class="h-lead">{h.lead}</span>
										{#if h.metric}
											<span class="h-metric mono">{h.metric}</span>
										{/if}
									</div>
									<p class="h-detail">{h.detail}</p>
								</div>
							{/each}
						</div>

						<div class="exp-stack">
							{#each item.stack as tech}
								<span class="chip">{tech}</span>
							{/each}
						</div>
					</article>
				{/each}
			</div>

			<aside class="edu-sidebar">
				<div class="edu-card">
					<div class="edu-icon">
						<GraduationCap size={20} />
					</div>
					<span class="edu-label mono">Education</span>
					<h3 class="edu-degree">{profile.education.degree}</h3>
					<p class="edu-inst">{profile.education.institution}</p>
					<p class="edu-meta mono">{profile.education.location} · {profile.education.year}</p>
				</div>

				<div class="availability-card">
					<div class="avail-top">
						<span class="live-dot" aria-hidden="true"></span>
						<span class="mono avail-kicker">Open to Opportunities</span>
					</div>
					<p class="avail-text">
						Serving notice period and available to join from <strong>1 February 2027</strong>.
						Focused on Java Backend, Spring Boot Microservices, and Distributed Systems roles.
					</p>
					<a href="#contact" class="btn btn-primary" style="width: 100%; margin-top: 0.4rem;">
						Start a Conversation
					</a>
				</div>
			</aside>
		</div>
	</div>
</section>

<style>
	.exp-layout {
		display: grid;
		grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.72fr);
		gap: 1.5rem;
		align-items: start;
	}

	.exp-card {
		padding: clamp(1.5rem, 3vw, 2.15rem);
		border-radius: var(--radius-lg);
		background: linear-gradient(170deg, rgba(19, 24, 34, 0.92), rgba(11, 14, 21, 0.96));
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 1.65rem;
	}

	.exp-head {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		padding-bottom: 1.35rem;
		border-bottom: 1px solid var(--border-hairline);
	}

	.exp-icon {
		width: 44px;
		height: 44px;
		border-radius: 12px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: var(--emerald-soft);
		border: 1px solid rgba(16, 185, 129, 0.3);
		color: var(--emerald-bright);
		flex-shrink: 0;
	}

	.exp-title-group {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.32rem;
	}

	.exp-role-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.exp-role {
		font-size: 1.35rem;
		font-weight: 600;
	}

	.exp-company {
		font-size: 1rem;
		color: var(--gold-bright);
		font-weight: 500;
	}

	.exp-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem 1.25rem;
		font-size: 0.74rem;
		color: var(--text-muted);
		margin-top: 0.15rem;
	}

	.exp-meta span {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
	}

	.highlight-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1rem;
	}

	.highlight-item {
		padding: 1rem 1.05rem;
		border-radius: var(--radius-md);
		background: rgba(255, 255, 255, 0.025);
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
		transition: border-color var(--transition-fast);
	}

	.highlight-item:hover {
		border-color: var(--border-subtle);
	}

	.h-top {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 0.5rem;
	}

	.h-lead {
		font-family: var(--font-display);
		font-size: 0.94rem;
		font-weight: 600;
		color: var(--text-primary);
		line-height: 1.3;
	}

	.h-metric {
		font-size: 0.66rem;
		padding: 0.18rem 0.45rem;
		border-radius: 5px;
		background: var(--gold-soft);
		color: var(--gold-bright);
		border: 1px solid rgba(212, 175, 99, 0.28);
		white-space: nowrap;
	}

	.h-detail {
		font-size: 0.85rem;
		color: var(--text-secondary);
		line-height: 1.58;
	}

	.exp-stack {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
		padding-top: 0.35rem;
	}

	.edu-sidebar {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.edu-card,
	.availability-card {
		padding: 1.5rem;
		border-radius: var(--radius-lg);
		background: linear-gradient(170deg, rgba(19, 24, 34, 0.92), rgba(11, 14, 21, 0.96));
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.55rem;
	}

	.edu-icon {
		width: 42px;
		height: 42px;
		border-radius: 11px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: var(--gold-soft);
		border: 1px solid rgba(212, 175, 99, 0.3);
		color: var(--gold-bright);
		margin-bottom: 0.35rem;
	}

	.edu-label {
		font-size: 0.7rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: var(--text-muted);
	}

	.edu-degree {
		font-size: 1.15rem;
		line-height: 1.3;
	}

	.edu-inst {
		font-size: 0.95rem;
		color: var(--text-secondary);
	}

	.edu-meta {
		font-size: 0.74rem;
		color: var(--text-muted);
		padding-top: 0.35rem;
	}

	.availability-card {
		border-color: rgba(16, 185, 129, 0.25);
		background: linear-gradient(165deg, rgba(16, 185, 129, 0.08), rgba(11, 14, 21, 0.96));
		gap: 0.8rem;
	}

	.avail-top {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.live-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--emerald-bright);
		box-shadow: 0 0 8px var(--emerald-bright);
		animation: pulseDot 2s infinite ease-in-out;
	}

	.avail-kicker {
		font-size: 0.74rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--emerald-bright);
	}

	.avail-text {
		font-size: 0.9rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.avail-text strong {
		color: var(--text-primary);
		font-weight: 600;
	}

	@media (max-width: 980px) {
		.exp-layout {
			grid-template-columns: 1fr;
		}
		.highlight-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
