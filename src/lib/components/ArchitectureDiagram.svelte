<script lang="ts">
	import { ShieldCheck, Cpu, Radio, Database, Wallet } from 'lucide-svelte';

	const nodes = [
		{
			id: 'ws',
			label: 'WebSocket Edge',
			meta: '10k+ live · AES-256',
			icon: ShieldCheck,
			tone: 'emerald'
		},
		{
			id: 'spring',
			label: 'Spring Boot 3.x',
			meta: 'Java 21 · Virtual Threads',
			icon: Cpu,
			tone: 'emerald'
		},
		{
			id: 'kafka',
			label: 'Apache Kafka Bus',
			meta: '50k+ events/day · 99.9%',
			icon: Radio,
			tone: 'gold'
		}
	];
</script>

<div class="arch-card" aria-label="Real-time gaming backend architecture diagram">
	<div class="card-top">
		<div class="traffic-dots" aria-hidden="true">
			<span></span><span></span><span></span>
		</div>
		<span class="mono top-label">live-topology · gaming-core</span>
		<span class="live-badge mono">
			<span class="dot"></span>
			p99 −40%
		</span>
	</div>

	<div class="pipeline">
		{#each nodes as node, i}
			{@const Icon = node.icon}
			<div class="node {node.tone}">
				<div class="node-icon">
					<Icon size={17} strokeWidth={1.9} />
				</div>
				<div class="node-body">
					<span class="node-title">{node.label}</span>
					<span class="node-meta mono">{node.meta}</span>
				</div>
				<span class="node-pill mono">OK</span>
			</div>
			{#if i < nodes.length - 1}
				<div class="connector" aria-hidden="true">
					<span class="pulse-line"></span>
				</div>
			{/if}
		{/each}

		<div class="branch-connector" aria-hidden="true">
			<span></span>
			<span></span>
		</div>

		<div class="leaf-grid">
			<div class="leaf-node">
				<div class="leaf-head">
					<Wallet size={14} />
					<span>Wallet & Audit</span>
				</div>
				<span class="mono leaf-meta">Idempotent Ledger</span>
			</div>
			<div class="leaf-node">
				<div class="leaf-head">
					<Database size={14} />
					<span>PostgreSQL</span>
				</div>
				<span class="mono leaf-meta">12s → 2s Queries</span>
			</div>
		</div>
	</div>

	<div class="card-foot mono">
		<span>poker · slots · mines · plinko</span>
		<span class="foot-latency">&lt;100 ms peak</span>
	</div>
</div>

<style>
	.arch-card {
		position: relative;
		background: linear-gradient(165deg, rgba(20, 25, 36, 0.94), rgba(11, 14, 21, 0.96));
		border: 1px solid var(--border-subtle);
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-card), 0 0 80px -30px rgba(16, 185, 129, 0.25);
		overflow: hidden;
		animation: floatSlow 7s ease-in-out infinite;
	}

	.arch-card::before {
		content: '';
		position: absolute;
		inset: 0 0 auto 0;
		height: 1px;
		background: linear-gradient(90deg, transparent, rgba(16, 185, 129, 0.55), rgba(212, 175, 99, 0.4), transparent);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
		padding: 0.85rem 1.15rem;
		border-bottom: 1px solid var(--border-hairline);
		background: rgba(255, 255, 255, 0.02);
	}

	.traffic-dots {
		display: flex;
		gap: 6px;
	}

	.traffic-dots span {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: rgba(255, 255, 255, 0.14);
	}

	.top-label {
		font-size: 0.72rem;
		color: var(--text-muted);
	}

	.live-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.7rem;
		padding: 0.2rem 0.55rem;
		border-radius: var(--radius-pill);
		background: var(--emerald-soft);
		color: var(--emerald-bright);
		border: 1px solid var(--border-accent);
	}

	.dot {
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--emerald-bright);
		animation: pulseDot 1.8s infinite ease-in-out;
	}

	.pipeline {
		padding: 1.3rem 1.25rem;
		display: flex;
		flex-direction: column;
		align-items: stretch;
	}

	.node {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding: 0.85rem 0.95rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 255, 255, 0.028);
		border: 1px solid var(--border-hairline);
		transition: border-color var(--transition-fast), transform var(--transition-fast);
	}

	.node:hover {
		border-color: var(--border-accent);
		transform: translateX(3px);
	}

	.node.gold:hover {
		border-color: var(--border-gold);
	}

	.node-icon {
		width: 36px;
		height: 36px;
		border-radius: 9px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		background: var(--emerald-soft);
		color: var(--emerald-bright);
		border: 1px solid rgba(16, 185, 129, 0.25);
	}

	.node.gold .node-icon {
		background: var(--gold-soft);
		color: var(--gold-bright);
		border-color: rgba(212, 175, 99, 0.28);
	}

	.node-body {
		display: flex;
		flex-direction: column;
		gap: 0.12rem;
		flex: 1;
		min-width: 0;
	}

	.node-title {
		font-family: var(--font-display);
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.node-meta {
		font-size: 0.72rem;
		color: var(--text-secondary);
	}

	.node-pill {
		font-size: 0.66rem;
		padding: 0.16rem 0.45rem;
		border-radius: 5px;
		background: rgba(16, 185, 129, 0.1);
		color: var(--emerald-bright);
	}

	.connector {
		position: relative;
		height: 20px;
		width: 2px;
		margin: 0 auto;
		background: rgba(255, 255, 255, 0.1);
		overflow: hidden;
	}

	.pulse-line {
		position: absolute;
		top: -10px;
		left: 0;
		width: 2px;
		height: 10px;
		background: linear-gradient(180deg, transparent, var(--emerald-bright));
		animation: packetDrop 1.8s linear infinite;
	}

	.branch-connector {
		position: relative;
		height: 18px;
		display: grid;
		grid-template-columns: 1fr 1fr;
		margin-inline: 24%;
		border-top: 1px solid rgba(255, 255, 255, 0.14);
		margin-top: 12px;
	}

	.branch-connector::before {
		content: '';
		position: absolute;
		top: -13px;
		left: 50%;
		width: 1px;
		height: 13px;
		background: rgba(255, 255, 255, 0.14);
	}

	.branch-connector span:first-child {
		border-left: 1px solid rgba(255, 255, 255, 0.14);
	}

	.branch-connector span:last-child {
		border-right: 1px solid rgba(255, 255, 255, 0.14);
	}

	.leaf-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 0.7rem;
	}

	.leaf-node {
		padding: 0.75rem 0.85rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 255, 255, 0.025);
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 0.28rem;
	}

	.leaf-head {
		display: flex;
		align-items: center;
		gap: 0.45rem;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--gold-bright);
	}

	.leaf-meta {
		font-size: 0.69rem;
		color: var(--text-muted);
	}

	.card-foot {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.75rem 1.2rem;
		border-top: 1px solid var(--border-hairline);
		background: rgba(0, 0, 0, 0.22);
		font-size: 0.71rem;
		color: var(--text-muted);
	}

	.foot-latency {
		color: var(--emerald-bright);
	}

	@keyframes packetDrop {
		0% {
			transform: translateY(0);
			opacity: 0;
		}
		25% {
			opacity: 1;
		}
		80% {
			opacity: 1;
		}
		100% {
			transform: translateY(30px);
			opacity: 0;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.arch-card,
		.pulse-line,
		.dot {
			animation: none;
		}
	}
</style>
