<script lang="ts">
	import { profile } from '$lib/data/profile';
	import { games } from '$lib/data/games';
</script>

<footer class="footer">
	<div class="container footer-inner">
		<div class="footer-brand">
			<span class="f-name">{profile.name}</span>
			<span class="f-tag mono">{profile.tagline}</span>
		</div>

		<div class="footer-links">
			<a href="/#games">Games ({games.length})</a>
			<a href="/#projects">Projects</a>
			<a href="/#experience">Experience</a>
			<a href="/#skills">Skills</a>
			<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
		</div>

		<p class="footer-copy mono">
			© {new Date().getFullYear()} {profile.name} · Built with SvelteKit
		</p>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		z-index: 1;
		border-top: 1px solid var(--border-hairline);
		background: rgba(6, 8, 12, 0.8);
		padding-block: 2.25rem;
	}

	.footer-inner {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem 2rem;
	}

	.footer-brand {
		display: flex;
		flex-direction: column;
		gap: 0.2rem;
	}

	.f-name {
		font-family: var(--font-display);
		font-weight: 600;
		font-size: 1rem;
	}

	.f-tag {
		font-size: 0.72rem;
		color: var(--text-muted);
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 1.25rem;
		font-size: 0.86rem;
		color: var(--text-secondary);
	}

	.footer-links a:hover {
		color: var(--emerald-bright);
	}

	.footer-copy {
		font-size: 0.72rem;
		color: var(--text-muted);
	}
</style>
