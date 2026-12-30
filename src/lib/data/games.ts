/**
 * SINGLE SOURCE OF TRUTH FOR PORTFOLIO GAMES
 * ------------------------------------------------------------------
 * How to replace artwork or wire up your live game links:
 * 1. Replace any image inside `static/images/games/<filename>`
 *    (or update `image` below to match your new filename).
 * 2. Set `liveUrl` to the real playable game URL (e.g. "https://...").
 *    - When a user clicks a game card, they go to `/games/<slug>`
 *      where they can see backend architecture, simulate a round,
 *      and click "Launch Live Game" to open `liveUrl`.
 *    - Want clicking a card to jump straight to `liveUrl` instead?
 *      Set `openExternalDirectly: true` on that game entry.
 */

export type GameCategory = 'Card Games' | 'Slots & RNG' | 'Instant / Crash';

export interface GameSpec {
	label: string;
	value: string;
}

export interface SimulationStep {
	stage: string;
	service: string;
	latencyMs: number;
	detail: string;
}

export interface GameItem {
	slug: string;
	title: string;
	shortTag: string;
	category: GameCategory;
	status: 'Production' | 'Live Engine';
	latency: string;
	throughput: string;
	/** Path relative to `static/`, e.g. `/images/games/texas-holdem.png` */
	image: string;
	imageAlt: string;
	/** Optional external URL to the real game — fill this in whenever ready */
	liveUrl?: string;
	/** Set to true if clicking the card on the home page should redirect straight to `liveUrl` */
	openExternalDirectly?: boolean;
	summary: string;
	description: string;
	accent: 'emerald' | 'gold';
	stack: string[];
	highlights: string[];
	specs: GameSpec[];
	kafkaTopic: string;
	wsChannel: string;
	sampleWsPayload: string;
	sampleKafkaEvent: string;
	simulationSteps: SimulationStep[];
}

export const gameCategories: ('All Games' | GameCategory)[] = [
	'All Games',
	'Card Games',
	'Slots & RNG',
	'Instant / Crash'
];

export const games: GameItem[] = [
	{
		slug: 'texas-holdem',
		title: "Texas Hold'em Poker",
		shortTag: 'Multiplayer Card Engine',
		category: 'Card Games',
		status: 'Production',
		latency: '42 ms avg',
		throughput: '10k+ WS sessions',
		image: '/images/games/texas-holdem.jpg',
		imageAlt: "Texas Hold'em Poker dark luxury table artwork",
		liveUrl: '',
		openExternalDirectly: false,
		summary:
			'Real-time multiplayer table state machine with AES-256 encrypted hole cards, turn timers, and seamless reconnect recovery.',
		description:
			"Built the high-concurrency backend powering cash tables and sit-and-go Texas Hold'em rooms. Each table runs an authoritative state machine managing pre-flop through showdown transitions, side-pot ledger splits, disconnect grace timers, and encrypted per-seat WebSocket broadcasts.",
		accent: 'emerald',
		stack: ['Java 21', 'Spring Boot 3.x', 'WebSocket', 'AES-256', 'Kafka', 'PostgreSQL'],
		highlights: [
			'Per-seat encrypted WebSocket frames ensure hole cards are never exposed across clients.',
			'Authoritative turn timer and auto-fold/auto-check orchestration survive transient socket drops.',
			'Deterministic side-pot resolution handles multi-way all-ins with exact ledger reconciliation.',
			'Hand histories and rake/commission entries publish asynchronously to partitioned Kafka topics.'
		],
		specs: [
			{ label: 'State Sync', value: 'WebSocket + AES-256' },
			{ label: 'Response Target', value: '< 100 ms peak' },
			{ label: 'Concurrency', value: 'Java Virtual Threads' },
			{ label: 'Recovery', value: 'Heartbeat + Session Resume' }
		],
		kafkaTopic: 'casino.poker.hand-settled.v2',
		wsChannel: 'wss://gateway/ws/table/{tableId}',
		sampleWsPayload: `{
  "event": "TABLE_ACTION_ACCEPTED",
  "tableId": "TH-9042",
  "handId": "H-881203",
  "round": "TURN",
  "actorSeat": 4,
  "action": "RAISE",
  "amount": 1200,
  "potTotal": 4850,
  "encryptedHoleCards": "AES256::q8V1...9kP2==",
  "serverTs": 1734860412481
}`,
		sampleKafkaEvent: `{
  "topic": "casino.poker.hand-settled.v2",
  "partitionKey": "TH-9042",
  "handId": "H-881203",
  "winners": [{ "playerId": "USR-4419", "payout": 4608, "pot": "MAIN" }],
  "rake": 242,
  "auditChecksum": "sha256:9f3d...c12a"
}`,
		simulationSteps: [
			{ stage: 'WS Ingress', service: 'Netty / Spring WS', latencyMs: 6, detail: 'Decrypt AES-256 raise frame & verify seat JWT' },
			{ stage: 'Rule Engine', service: 'TableStateMachine', latencyMs: 11, detail: 'Validate turn order, stack size & min-raise rules' },
			{ stage: 'Wallet Lock', service: 'WalletService', latencyMs: 14, detail: 'Atomic debit + ledger entry with idempotency key' },
			{ stage: 'Kafka Emit', service: 'KafkaProducer', latencyMs: 5, detail: 'Publish event to casino.poker.hand-settled.v2' },
			{ stage: 'Broadcast', service: 'SessionRegistry', latencyMs: 6, detail: 'Push updated encrypted table state to 9 seats' }
		]
	},
	{
		slug: 'omaha-tournament',
		title: 'Omaha & Tournament Lobby',
		shortTag: 'Recurring Multi-Table Events',
		category: 'Card Games',
		status: 'Production',
		latency: '58 ms avg',
		throughput: '0 dupes / 6 mos',
		image: '/images/games/omaha-tournament.jpg',
		imageAlt: 'Omaha poker cards and gold dealer button tournament artwork',
		liveUrl: '',
		openExternalDirectly: false,
		summary:
			'Four-card Omaha variants paired with a Quartz-driven recurring tournament scheduler and automated table balancing.',
		description:
			'Combines Omaha hand evaluation with the enterprise recurring tournament engine. Parent schedule templates automatically spawn child events at minute, hour, or day intervals with PostgreSQL idempotency constraints and instant admin chain-stop controls.',
		accent: 'gold',
		stack: ['Spring Boot 3.x', 'Quartz Scheduler', 'Kafka', 'PostgreSQL', 'WebSocket'],
		highlights: [
			'Exact 2-hole + 3-board Omaha hand evaluator executes in microseconds under peak load.',
			'Quartz Scheduler auto-spawns child tournaments with zero duplicate instances over 6+ months.',
			'Admin chain-stop switches halt recurring parent series cleanly without breaking active tables.',
			'Blind-level progression and prize-pool payouts broadcast to all lobbies over Kafka.'
		],
		specs: [
			{ label: 'Scheduler', value: 'Quartz + DB Unique Locks' },
			{ label: 'Intervals', value: 'Minutes / Hours / Days' },
			{ label: 'Duplicate Rate', value: '0 in 6 months prod' },
			{ label: 'Settlement', value: 'Event-Driven Kafka' }
		],
		kafkaTopic: 'casino.tournament.lifecycle.v1',
		wsChannel: 'wss://gateway/ws/tournament/{seriesId}',
		sampleWsPayload: `{
  "event": "TOURNAMENT_CHILD_SPAWNED",
  "parentId": "TPL-OMAHA-DAILY",
  "tournamentId": "TRN-20261222-1400",
  "blindLevel": 1,
  "smallBlind": 50,
  "bigBlind": 100,
  "registeredPlayers": 64,
  "nextSpawnAt": "2026-12-22T15:00:00Z"
}`,
		sampleKafkaEvent: `{
  "topic": "casino.tournament.lifecycle.v1",
  "partitionKey": "TPL-OMAHA-DAILY",
  "idempotencyKey": "spawn:TPL-OMAHA-DAILY:202612221400",
  "status": "REGISTRATION_OPEN",
  "buyIn": 500,
  "guaranteedPool": 50000
}`,
		simulationSteps: [
			{ stage: 'Quartz Trigger', service: 'TournamentJob', latencyMs: 8, detail: 'Fire recurring parent rule (hourly interval)' },
			{ stage: 'Idempotency', service: 'PostgreSQL', latencyMs: 12, detail: 'Verify unique spawn key constraint (0 duplicates)' },
			{ stage: 'Table Seed', service: 'OmahaEngine', latencyMs: 19, detail: 'Create blind structure, prize curve & lobby tables' },
			{ stage: 'Kafka Emit', service: 'KafkaProducer', latencyMs: 7, detail: 'Broadcast lifecycle event to lobby & audit consumers' },
			{ stage: 'WS Push', service: 'LobbyGateway', latencyMs: 12, detail: 'Notify subscribed clients with live countdown' }
		]
	},
	{
		slug: 'slots',
		title: 'Video & Classic Slots',
		shortTag: 'High-Throughput RNG Engine',
		category: 'Slots & RNG',
		status: 'Live Engine',
		latency: '31 ms avg',
		throughput: '50k+ spins / day',
		image: '/images/games/slots.jpg',
		imageAlt: 'Dark brushed gold and emerald video slots reel drums artwork',
		liveUrl: '',
		openExternalDirectly: false,
		summary:
			'Low-latency reel resolution service with payline evaluation, idempotent wallet transactions, and immutable Kafka audit logs.',
		description:
			'Engineered to absorb rapid-fire spin bursts across multiple slot themes and payline configurations. Every spin completes atomic stake debit, weighted reel RNG outcome evaluation, bonus-round state persistence, and prize credit well below 100 ms.',
		accent: 'gold',
		stack: ['Java 17/21', 'Spring Boot 3.x', 'Kafka', 'PostgreSQL', 'Spring Security', 'REST/WS'],
		highlights: [
			'Configurable reel strips, paylines, and volatility profiles stored cleanly outside game code.',
			'Double-entry wallet debit/credit guarantees zero lost credits or duplicate payouts on retries.',
			'Sub-100 ms spin round-trip powered by virtual threads and tuned HikariCP connection pools.',
			'Every outcome, RTP snapshot, and bonus trigger feeds an immutable Kafka audit stream.'
		],
		specs: [
			{ label: 'Outcome Engine', value: 'Weighted Reel RNG' },
			{ label: 'Tx Safety', value: 'Idempotency Keys' },
			{ label: 'Avg Round-Trip', value: '31 ms end-to-end' },
			{ label: 'Audit Trail', value: 'Kafka Immutable Log' }
		],
		kafkaTopic: 'casino.slots.spin-audit.v1',
		wsChannel: 'wss://gateway/ws/slots/{gameCode}',
		sampleWsPayload: `{
  "event": "SPIN_RESOLVED",
  "spinId": "SPN-7741290",
  "gameCode": "EMERALD_VAULT_5X3",
  "matrix": [["GEM","7","DIA"],["DIA","DIA","DIA"],["BAR","GEM","7"]],
  "winningLines": [{ "line": 2, "symbol": "DIA", "multiplier": 15 }],
  "stake": 100,
  "payout": 1500,
  "balanceAfter": 14250
}`,
		sampleKafkaEvent: `{
  "topic": "casino.slots.spin-audit.v1",
  "partitionKey": "USR-8812",
  "spinId": "SPN-7741290",
  "stake": 100,
  "payout": 1500,
  "rtpWindow": 0.964,
  "walletTxRef": "TX-9910421"
}`,
		simulationSteps: [
			{ stage: 'Auth & Limit', service: 'Spring Security', latencyMs: 4, detail: 'Validate JWT token & player bet-limit policy' },
			{ stage: 'Stake Debit', service: 'WalletService', latencyMs: 9, detail: 'Atomic debit with spinId idempotency guard' },
			{ stage: 'RNG Evaluate', service: 'SlotsEngine', latencyMs: 5, detail: 'Generate 5x3 reel stops & evaluate paylines' },
			{ stage: 'Prize Credit', service: 'WalletService', latencyMs: 8, detail: 'Credit win payout & record financial audit row' },
			{ stage: 'Kafka Audit', service: 'KafkaProducer', latencyMs: 5, detail: 'Stream spin outcome to reporting & RTP monitors' }
		]
	},
	{
		slug: 'mines',
		title: 'Mines',
		shortTag: 'Interactive Grid Strategy',
		category: 'Instant / Crash',
		status: 'Production',
		latency: '24 ms avg',
		throughput: 'Instant tile reveal',
		image: '/images/games/mines.jpg',
		imageAlt: 'Dark slate 5x5 Mines grid with glowing emerald diamonds artwork',
		liveUrl: '',
		openExternalDirectly: false,
		summary:
			'Stateful 5×5 tile-reveal backend with server-committed mine maps, dynamic multiplier curves, and instant cash-out settlement.',
		description:
			'Players navigate a 25-tile grid choosing risk profiles from 1 to 24 hidden mines. The backend pre-commits encrypted mine coordinates at round start, validates each tile reveal strictly server-side, recalculates exact multipliers, and executes atomic cash-out settlement.',
		accent: 'emerald',
		stack: ['Java 21', 'Spring Boot 3.x', 'WebSocket', 'AES-256', 'PostgreSQL', 'Kafka'],
		highlights: [
			'Encrypted server-side mine layout prevents client tampering or packet inspection exploits.',
			'Supports mid-round reconnects so active multipliers and opened tiles restore instantaneously.',
			'Instant cash-out path prevents double-claim race conditions using optimistic row locking.',
			'Real-time bet volume and exposure metrics stream to back-office risk dashboards via Kafka.'
		],
		specs: [
			{ label: 'Grid Size', value: '5×5 (25 Tiles)' },
			{ label: 'Lock Strategy', value: 'Optimistic Versioning' },
			{ label: 'Avg Reveal Time', value: '24 ms server-side' },
			{ label: 'Payload Security', value: 'AES-256 Encrypted' }
		],
		kafkaTopic: 'casino.instant.mines-round.v1',
		wsChannel: 'wss://gateway/ws/mines/{sessionId}',
		sampleWsPayload: `{
  "event": "TILE_REVEALED",
  "roundId": "MN-552019",
  "tileIndex": 12,
  "result": "DIAMOND",
  "revealedCount": 4,
  "mineCount": 5,
  "currentMultiplier": 2.94,
  "cashoutAvailable": 1470.00
}`,
		sampleKafkaEvent: `{
  "topic": "casino.instant.mines-round.v1",
  "partitionKey": "MN-552019",
  "status": "CASHED_OUT",
  "stake": 500,
  "payout": 1470,
  "serverSeedHash": "sha256:4a8f...71eb",
  "settledAt": "2026-12-22T09:41:08Z"
}`,
		simulationSteps: [
			{ stage: 'WS Decrypt', service: 'SessionGateway', latencyMs: 4, detail: 'Decrypt tileIndex reveal request & check round state' },
			{ stage: 'State Guard', service: 'MinesEngine', latencyMs: 6, detail: 'Prevent duplicate tile pick; verify un-busted round' },
			{ stage: 'Map Check', service: 'SeedEvaluator', latencyMs: 4, detail: 'Check server-committed mine bitmask for tileIndex' },
			{ stage: 'Multiplier', service: 'PayoutCalc', latencyMs: 5, detail: 'Compute combinatorial payout curve & next cashout' },
			{ stage: 'Audit Sync', service: 'Kafka / WS', latencyMs: 5, detail: 'Emit reveal delta & push encrypted tile response' }
		]
	},
	{
		slug: 'plinko',
		title: 'Plinko',
		shortTag: 'High-Speed Physics Drop',
		category: 'Instant / Crash',
		status: 'Live Engine',
		latency: '22 ms avg',
		throughput: 'Burst-ready threads',
		image: '/images/games/plinko.jpg',
		imageAlt: 'Minimalist champagne gold Plinko pegs with glowing emerald spheres artwork',
		liveUrl: '',
		openExternalDirectly: false,
		summary:
			'Deterministic peg-path generation engine tuned for rapid multi-ball drops with zero jitter and instant wallet payouts.',
		description:
			'Designed to handle continuous multi-ball drop bursts per user without blocking worker threads. The server computes the complete left/right peg path and target multiplier bucket immediately upon wager acceptance, returning a compact vector for silky 60fps client animation.',
		accent: 'emerald',
		stack: ['Java 21', 'Virtual Threads', 'Spring Boot 3.x', 'Kafka', 'PostgreSQL', 'WebSocket'],
		highlights: [
			'Server generates deterministic left/right path vectors so client visuals match settled payouts.',
			'Handles concurrent auto-drop bursts efficiently with non-blocking Java 21 virtual threads.',
			'Supports configurable risk modes (Low, Medium, High) and row depths (8–16 rows).',
			'Batched Kafka audit events keep PostgreSQL write load flat during peak traffic spikes.'
		],
		specs: [
			{ label: 'Row Depths', value: '8 – 16 Configurable' },
			{ label: 'Path Encoding', value: 'Compact Bit-Vector' },
			{ label: 'Avg Compute', value: '22 ms peak load' },
			{ label: 'Burst Handling', value: 'Virtual Threads' }
		],
		kafkaTopic: 'casino.instant.plinko-drop.v1',
		wsChannel: 'wss://gateway/ws/plinko/{sessionId}',
		sampleWsPayload: `{
  "event": "DROP_PATH_ISSUED",
  "dropId": "PLK-301984",
  "rows": 12,
  "risk": "MEDIUM",
  "path": ["L","R","R","L","R","L","L","R","R","R","L","R"],
  "bucketIndex": 7,
  "multiplier": 4.0,
  "stake": 250,
  "payout": 1000
}`,
		sampleKafkaEvent: `{
  "topic": "casino.instant.plinko-drop.v1",
  "partitionKey": "USR-2201",
  "dropId": "PLK-301984",
  "risk": "MEDIUM",
  "multiplier": 4.0,
  "stake": 250,
  "payout": 1000
}`,
		simulationSteps: [
			{ stage: 'Drop Intake', service: 'PlinkoController', latencyMs: 3, detail: 'Accept wager burst on lightweight virtual thread' },
			{ stage: 'Wallet Debit', service: 'WalletService', latencyMs: 7, detail: 'Deduct stake with monotonic sequence nonce' },
			{ stage: 'Path Gen', service: 'PhysicsSeedSvc', latencyMs: 3, detail: 'Compute 12-row L/R peg trajectory & bucket index' },
			{ stage: 'Payout Settle', service: 'WalletService', latencyMs: 5, detail: 'Apply multiplier credit to player balance' },
			{ stage: 'Stream & Push', service: 'Kafka / WS', latencyMs: 4, detail: 'Return path vector for 60fps animation & log event' }
		]
	}
];

export function getGameBySlug(slug: string): GameItem | undefined {
	return games.find((g) => g.slug === slug);
}

export function getAdjacentGames(slug: string): { prev: GameItem; next: GameItem } {
	const index = games.findIndex((g) => g.slug === slug);
	const safeIndex = index === -1 ? 0 : index;
	const prev = games[(safeIndex - 1 + games.length) % games.length];
	const next = games[(safeIndex + 1) % games.length];
	return { prev, next };
}
