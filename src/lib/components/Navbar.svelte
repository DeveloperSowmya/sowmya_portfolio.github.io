<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { Menu, X } from 'lucide-svelte';
	import { profile } from '$lib/data/profile';

	let scrolled = $state(false);
	let mobileOpen = $state(false);

	const navLinks = [
		{ label: 'Games', href: '/#games' },
		{ label: 'Projects', href: '/#projects' },
		{ label: 'Experience', href: '/#experience' },
		{ label: 'Skills', href: '/#skills' },
		{ label: 'Contact', href: '/#contact' }
	];

	onMount(() => {
		const onScroll = () => {
			scrolled = window.scrollY > 24;
		};
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});

	function closeMobile() {
		mobileOpen = false;
	}
</script>

<header class="navbar" class:scrolled>
	<div class="container nav-inner">
		<a href="/" class="brand" aria-label="B. Sowmya Home" onclick={closeMobile}>
			<span class="brand-mark">
				<span>{profile.initials}</span>
				<span class="brand-dot" aria-hidden="true"></span>
			</span>
			<span class="brand-text">
				<span class="brand-name">{profile.name}</span>
				<span class="brand-role mono">Java Backend</span>
			</span>
		</a>

		<nav class="nav-links" aria-label="Primary navigation">
			{#each navLinks as link}
				<a
					href={link.href}
					class="nav-link"
					class:active={link.href === '/#games' && $page.url.pathname.startsWith('/games')}
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="nav-actions">
			<a href="/#contact" class="status-pill" title={profile.availability}>
				<span class="live-dot" aria-hidden="true"></span>
				<span>{profile.availabilityShort}</span>
			</a>
			<button
				type="button"
				class="mobile-toggle"
				aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
				aria-expanded={mobileOpen}
				onclick={() => (mobileOpen = !mobileOpen)}
			>
				{#if mobileOpen}
					<X size={20} />
				{:else}
					<Menu size={20} />
				{/if}
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<div class="mobile-menu">
			<div class="container mobile-inner">
				{#each navLinks as link}
					<a href={link.href} class="mobile-link" onclick={closeMobile}>{link.label}</a>
				{/each}
				<div class="mobile-status">
					<span class="live-dot" aria-hidden="true"></span>
					<span>{profile.availability}</span>
				</div>
			</div>
		</div>
	{/if}
</header>

<style>
	.navbar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		height: var(--nav-height);
		z-index: 100;
		transition:
			background-color var(--transition-med),
			border-color var(--transition-med),
			backdrop-filter var(--transition-med);
		border-bottom: 1px solid transparent;
	}

	.navbar.scrolled {
		background-color: var(--bg-glass);
		backdrop-filter: blur(18px);
		-webkit-backdrop-filter: blur(18px);
		border-bottom-color: var(--border-hairline);
	}

	.nav-inner {
		height: 100%;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.78rem;
		flex-shrink: 0;
	}

	.brand-mark {
		position: relative;
		width: 38px;
		height: 38px;
		border-radius: 10px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: linear-gradient(145deg, #161b26, #0d1016);
		border: 1px solid rgba(16, 185, 129, 0.35);
		font-family: var(--font-display);
		font-weight: 700;
		font-size: 0.92rem;
		letter-spacing: -0.02em;
		color: var(--text-primary);
	}

	.brand-dot {
		position: absolute;
		top: -2px;
		right: -2px;
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--emerald);
		box-shadow: 0 0 10px var(--emerald);
	}

	.brand-text {
		display: flex;
		flex-direction: column;
		line-height: 1.15;
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: 0.98rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.brand-role {
		font-size: 0.69rem;
		color: var(--text-muted);
		letter-spacing: 0.04em;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.28rem;
		border-radius: var(--radius-pill);
		background: rgba(255, 255, 255, 0.025);
		border: 1px solid var(--border-hairline);
	}

	.nav-link {
		padding: 0.42rem 0.92rem;
		border-radius: var(--radius-pill);
		font-size: 0.86rem;
		font-weight: 500;
		color: var(--text-secondary);
		transition: color var(--transition-fast), background-color var(--transition-fast);
	}

	.nav-link:hover,
	.nav-link.active {
		color: var(--text-primary);
		background: rgba(255, 255, 255, 0.07);
	}

	.nav-actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.status-pill {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.42rem 0.85rem;
		border-radius: var(--radius-pill);
		background: rgba(16, 185, 129, 0.08);
		border: 1px solid rgba(16, 185, 129, 0.28);
		font-family: var(--font-mono);
		font-size: 0.73rem;
		color: var(--emerald-bright);
		transition: background-color var(--transition-fast), border-color var(--transition-fast);
	}

	.status-pill:hover {
		background: rgba(16, 185, 129, 0.14);
		border-color: rgba(16, 185, 129, 0.48);
	}

	.live-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--emerald-bright);
		box-shadow: 0 0 8px rgba(52, 211, 153, 0.85);
		animation: pulseDot 2.1s infinite ease-in-out;
		flex-shrink: 0;
	}

	.mobile-toggle {
		display: none;
		width: 40px;
		height: 40px;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius-xs);
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		cursor: pointer;
	}

	.mobile-menu {
		background: rgba(10, 13, 19, 0.96);
		backdrop-filter: blur(18px);
		border-bottom: 1px solid var(--border-subtle);
	}

	.mobile-inner {
		display: flex;
		flex-direction: column;
		padding-block: 1rem 1.35rem;
		gap: 0.25rem;
	}

	.mobile-link {
		padding: 0.75rem 0.5rem;
		font-size: 1rem;
		font-weight: 500;
		color: var(--text-secondary);
		border-bottom: 1px solid var(--border-hairline);
	}

	.mobile-link:hover {
		color: var(--emerald-bright);
	}

	.mobile-status {
		display: flex;
		align-items: center;
		gap: 0.55rem;
		margin-top: 0.85rem;
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--emerald-bright);
	}

	@media (max-width: 900px) {
		.nav-links,
		.status-pill {
			display: none;
		}
		.mobile-toggle {
			display: inline-flex;
		}
	}
</style>
