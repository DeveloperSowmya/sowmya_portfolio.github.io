<script lang="ts">
	import { Play, RotateCcw, CheckCircle2, Radio, Lock } from 'lucide-svelte';
	import type { GameItem } from '$lib/data/games';

	let { game }: { game: GameItem } = $props();

	let activeTab = $state<'flow' | 'ws' | 'kafka'>('flow');
	let running = $state(false);
	let activeStep = $state(-1);
	let completedSteps = $state<number[]>([]);
	let runCount = $state(0);
	let timerIds: ReturnType<typeof setTimeout>[] = [];

	const totalLatency = $derived(
		completedSteps.reduce((sum, idx) => sum + (game.simulationSteps[idx]?.latencyMs ?? 0), 0)
	);

	const expectedTotal = $derived(
		game.simulationSteps.reduce((sum, s) => sum + s.latencyMs, 0)
	);

	// Reset simulator state cleanly when switching between games
	$effect(() => {
		const _slug = game.slug;
		clearTimers();
		running = false;
		activeStep = -1;
		completedSteps = game.simulationSteps.map((_, idx) => idx);
		activeTab = 'flow';
	});

	function clearTimers() {
		for (const id of timerIds) clearTimeout(id);
		timerIds = [];
	}

	function runSimulation() {
		clearTimers();
		activeTab = 'flow';
		running = true;
		completedSteps = [];
		activeStep = 0;
		runCount += 1;

		let elapsed = 0;
		game.simulationSteps.forEach((step, idx) => {
			elapsed += 340;
			const id = setTimeout(() => {
				completedSteps = [...completedSteps, idx];
				if (idx < game.simulationSteps.length - 1) {
					activeStep = idx + 1;
				} else {
					activeStep = -1;
					running = false;
				}
			}, elapsed);
			timerIds.push(id);
		});
	}

	function resetSimulation() {
		clearTimers();
		running = false;
		activeStep = -1;
		completedSteps = [];
	}
</script>

<div class="sim-shell">
	<div class="sim-header">
		<div class="tabs" role="tablist" aria-label="Inspect game backend">
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'flow'}
				class="tab-btn mono"
				class:active={activeTab === 'flow'}
				onclick={() => (activeTab = 'flow')}
			>
				Round Pipeline
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'ws'}
				class="tab-btn mono"
				class:active={activeTab === 'ws'}
				onclick={() => (activeTab = 'ws')}
			>
				<Lock size={12} />
				WS Frame
			</button>
			<button
				type="button"
				role="tab"
				aria-selected={activeTab === 'kafka'}
				class="tab-btn mono"
				class:active={activeTab === 'kafka'}
				onclick={() => (activeTab = 'kafka')}
			>
				<Radio size={12} />
				Kafka Event
			</button>
		</div>

		<div class="sim-controls">
			<span class="total-badge mono">
				{completedSteps.length > 0 ? totalLatency : expectedTotal} ms total
			</span>
			<button
				type="button"
				class="sim-btn primary mono"
				disabled={running}
				onclick={runSimulation}
			>
				<Play size={13} />
				<span>{running ? 'Simulating…' : runCount > 0 ? 'Replay Round' : 'Simulate Round'}</span>
			</button>
			{#if completedSteps.length > 0 && !running}
				<button type="button" class="sim-btn icon-only" aria-label="Reset trace" onclick={resetSimulation}>
					<RotateCcw size={14} />
				</button>
			{/if}
		</div>
	</div>

	<div class="sim-body">
		{#if activeTab === 'flow'}
			<div class="steps-list">
				{#each game.simulationSteps as step, idx}
					{@const isDone = completedSteps.includes(idx)}
					{@const isActive = activeStep === idx}
					<div class="step-row" class:done={isDone} class:active={isActive}>
						<div class="step-index mono">
							{#if isDone}
								<CheckCircle2 size={16} />
							{:else}
								<span>0{idx + 1}</span>
							{/if}
						</div>
						<div class="step-content">
							<div class="step-title-row">
								<span class="step-stage">{step.stage}</span>
								<span class="step-service mono">{step.service}</span>
							</div>
							<p class="step-detail">{step.detail}</p>
						</div>
						<span class="step-latency mono">+{step.latencyMs} ms</span>
					</div>
				{/each}
			</div>
		{:else if activeTab === 'ws'}
			<div class="code-pane">
				<div class="code-meta mono">
					<span>CHANNEL: {game.wsChannel}</span>
					<span class="enc-tag">AES-256-GCM</span>
				</div>
				<pre class="mono"><code>{game.sampleWsPayload}</code></pre>
			</div>
		{:else}
			<div class="code-pane">
				<div class="code-meta mono">
					<span>TOPIC: {game.kafkaTopic}</span>
					<span class="kafka-tag">AT-LEAST-ONCE</span>
				</div>
				<pre class="mono"><code>{game.sampleKafkaEvent}</code></pre>
			</div>
		{/if}
	</div>
</div>

<style>
	.sim-shell {
		border-radius: var(--radius-lg);
		background: linear-gradient(175deg, rgba(17, 21, 30, 0.96), rgba(9, 12, 18, 0.98));
		border: 1px solid var(--border-subtle);
		overflow: hidden;
		box-shadow: var(--shadow-card);
	}

	.sim-header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
		padding: 0.9rem 1.15rem;
		border-bottom: 1px solid var(--border-hairline);
		background: rgba(255, 255, 255, 0.025);
	}

	.tabs {
		display: inline-flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.tab-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		padding: 0.42rem 0.78rem;
		border-radius: 7px;
		font-size: 0.74rem;
		color: var(--text-secondary);
		background: transparent;
		border: 1px solid transparent;
		cursor: pointer;
		transition: color var(--transition-fast), background-color var(--transition-fast), border-color var(--transition-fast);
	}

	.tab-btn:hover {
		color: var(--text-primary);
		background: rgba(255, 255, 255, 0.04);
	}

	.tab-btn.active {
		color: var(--emerald-bright);
		background: var(--emerald-soft);
		border-color: rgba(16, 185, 129, 0.3);
	}

	.sim-controls {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
	}

	.total-badge {
		font-size: 0.72rem;
		padding: 0.34rem 0.65rem;
		border-radius: var(--radius-pill);
		background: rgba(212, 175, 99, 0.12);
		color: var(--gold-bright);
		border: 1px solid rgba(212, 175, 99, 0.3);
	}

	.sim-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.44rem 0.85rem;
		border-radius: 8px;
		font-size: 0.74rem;
		font-weight: 500;
		cursor: pointer;
		border: 1px solid var(--border-subtle);
		background: rgba(255, 255, 255, 0.04);
		color: var(--text-primary);
		transition: background-color var(--transition-fast), border-color var(--transition-fast);
	}

	.sim-btn.primary {
		background: var(--emerald);
		color: #04130d;
		border-color: transparent;
		font-weight: 600;
	}

	.sim-btn.primary:hover:not(:disabled) {
		background: var(--emerald-bright);
	}

	.sim-btn:disabled {
		opacity: 0.7;
		cursor: wait;
	}

	.sim-btn.icon-only {
		padding: 0.44rem;
	}

	.sim-body {
		padding: 1.2rem;
	}

	.steps-list {
		display: flex;
		flex-direction: column;
		gap: 0.65rem;
	}

	.step-row {
		display: grid;
		grid-template-columns: 34px minmax(0, 1fr) auto;
		gap: 0.9rem;
		align-items: center;
		padding: 0.82rem 0.95rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 255, 255, 0.02);
		border: 1px solid var(--border-hairline);
		opacity: 0.52;
		transition:
			opacity var(--transition-fast),
			border-color var(--transition-fast),
			background-color var(--transition-fast),
			transform var(--transition-fast);
	}

	.step-row.active {
		opacity: 1;
		border-color: rgba(212, 175, 99, 0.55);
		background: rgba(212, 175, 99, 0.06);
		transform: translateX(3px);
	}

	.step-row.done {
		opacity: 1;
		border-color: rgba(16, 185, 129, 0.28);
		background: rgba(16, 185, 129, 0.045);
	}

	.step-index {
		width: 32px;
		height: 32px;
		border-radius: 8px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		font-size: 0.72rem;
		background: rgba(255, 255, 255, 0.04);
		color: var(--text-muted);
	}

	.step-row.done .step-index {
		background: var(--emerald-soft);
		color: var(--emerald-bright);
	}

	.step-row.active .step-index {
		background: var(--gold-soft);
		color: var(--gold-bright);
	}

	.step-content {
		display: flex;
		flex-direction: column;
		gap: 0.16rem;
		min-width: 0;
	}

	.step-title-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.step-stage {
		font-family: var(--font-display);
		font-size: 0.94rem;
		font-weight: 600;
		color: var(--text-primary);
	}

	.step-service {
		font-size: 0.68rem;
		padding: 0.12rem 0.42rem;
		border-radius: 4px;
		background: rgba(255, 255, 255, 0.05);
		color: var(--text-secondary);
	}

	.step-detail {
		font-size: 0.82rem;
		color: var(--text-secondary);
		line-height: 1.45;
	}

	.step-latency {
		font-size: 0.74rem;
		font-weight: 600;
		color: var(--emerald-bright);
		white-space: nowrap;
	}

	.code-pane {
		border-radius: var(--radius-sm);
		background: #070a0f;
		border: 1px solid var(--border-hairline);
		overflow: hidden;
	}

	.code-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		padding: 0.62rem 0.95rem;
		border-bottom: 1px solid var(--border-hairline);
		background: rgba(255, 255, 255, 0.02);
		font-size: 0.69rem;
		color: var(--text-muted);
	}

	.enc-tag {
		color: var(--emerald-bright);
	}

	.kafka-tag {
		color: var(--gold-bright);
	}

	pre {
		padding: 1rem 1.1rem;
		font-size: 0.78rem;
		line-height: 1.65;
		color: #d7e3dc;
		overflow-x: auto;
	}

	@media (max-width: 600px) {
		.step-row {
			grid-template-columns: 32px minmax(0, 1fr);
		}
		.step-latency {
			grid-column: 2;
		}
	}
</style>
