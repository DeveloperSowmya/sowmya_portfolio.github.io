export interface Metric {
	value: string;
	label: string;
	detail: string;
	accent?: 'emerald' | 'gold';
}

export interface ExperienceItem {
	company: string;
	role: string;
	location: string;
	period: string;
	duration: string;
	highlights: {
		lead: string;
		detail: string;
		metric?: string;
	}[];
	stack: string[];
}

export interface ProjectItem {
	id: string;
	title: string;
	period?: string;
	tagline: string;
	summary: string;
	stack: string[];
	metrics: { value: string; label: string }[];
	highlights: string[];
	architectureNote: string;
	relatedGames?: string[];
}

export interface SkillGroup {
	category: string;
	code: string;
	items: string[];
	accent?: 'emerald' | 'gold' | 'neutral';
}

export const profile = {
	name: 'B. Sowmya',
	initials: 'BS',
	role: 'Java Backend Developer',
	headline: 'Building high-throughput real-time gaming systems.',
	subheadline:
		'Java 17/21 & Spring Boot 3.x engineer with 4 years of production experience delivering microservices, Apache Kafka event pipelines, encrypted WebSocket engines, and tuned PostgreSQL platforms serving thousands of concurrent users.',
	tagline: 'Spring Boot · Microservices · Kafka · PostgreSQL',
	location: 'Warangal, India',
	phone: '+91-7032034580',
	email: 'sowmyabasvaraj2000@gmail.com',
	linkedin: 'https://linkedin.com/in/sowmya-b',
	linkedinLabel: 'linkedin.com/in/sowmya-b',
	availability: 'Serving notice period · Available from 1 February 2027',
	availabilityShort: 'Available 1 Feb 2027',
	education: {
		degree: 'Master of Business Administration (MBA)',
		institution: 'Kakatiya University',
		location: 'Warangal, India',
		year: '2021'
	}
};

export const metrics: Metric[] = [
	{
		value: '10k+',
		label: 'Concurrent WebSockets',
		detail: 'Live encrypted sessions supported on Spring Boot 3.x',
		accent: 'emerald'
	},
	{
		value: '40%',
		label: 'Lower p99 Latency',
		detail: 'Achieved via Java virtual threads & connection pooling',
		accent: 'gold'
	},
	{
		value: '12s → 2s',
		label: 'Query Tuning Gain',
		detail: 'PostgreSQL EXPLAIN ANALYZE, CTEs & composite indexes',
		accent: 'emerald'
	},
	{
		value: '50k+',
		label: 'Kafka Events / Day',
		detail: '99.9% delivery reliability across game, wallet & audit topics',
		accent: 'gold'
	}
];

export const secondaryStats = [
	{ value: '20+', label: 'Real-time games shipped' },
	{ value: '50+', label: 'REST APIs secured (JWT / OAuth2)' },
	{ value: '75+', label: 'Admin portal screens built' },
	{ value: '0', label: 'Duplicate tournaments in 6 months' }
];

export const experience: ExperienceItem[] = [
	{
		company: 'Sooper Tech Software Info Solutions Pvt Ltd',
		role: 'Full Stack Java Developer',
		location: 'Warangal, India',
		period: '2022 – Present',
		duration: '4 years',
		highlights: [
			{
				lead: 'High-Concurrency Microservices',
				detail:
					'Built Spring Boot 3.x microservices for a real-time casino platform supporting 10k+ concurrent WebSocket connections; reduced API p99 latency by 40% through asynchronous processing (Java virtual threads) and connection pooling.',
				metric: '10k+ WS · −40% p99'
			},
			{
				lead: 'Event-Driven Kafka Pipelines',
				detail:
					'Designed Apache Kafka event pipelines (producers, consumers, topic partitioning) decoupling the game engine, wallet, and audit services, achieving 99.9% message delivery reliability.',
				metric: '99.9% reliability'
			},
			{
				lead: 'API Security & OAuth2 Integration',
				detail:
					'Secured 50+ REST endpoints with Spring Security, JWT, and role-based access control; integrated OAuth2 for third-party PAM client authentication.',
				metric: '50+ endpoints'
			},
			{
				lead: 'PostgreSQL Performance Tuning',
				detail:
					'Tuned analytical and reporting queries using EXPLAIN ANALYZE, CTEs, window functions, and composite indexes, cutting dashboard response time from 12 s to 2 s.',
				metric: '6× faster'
			},
			{
				lead: 'CI/CD & Zero-Downtime Releases',
				detail:
					'Maintained Jenkins CI/CD pipelines with GitFlow branching and automated build and test gates, enabling zero-downtime production deployments.'
			},
			{
				lead: 'Production Reliability & AI Workflows',
				detail:
					'Troubleshot live issues across WebSocket, Kafka, and wallet flows using structured log and database analysis; leveraged GitHub Copilot and ChatGPT for boilerplate and unit-test scaffolding.'
			}
		],
		stack: [
			'Java 17/21',
			'Spring Boot 3.x',
			'Apache Kafka',
			'WebSocket',
			'AES-256',
			'PostgreSQL',
			'Spring Security',
			'JWT / OAuth2',
			'Jenkins CI/CD'
		]
	}
];

export const projects: ProjectItem[] = [
	{
		id: 'enterprise-casino-platform',
		title: 'Enterprise Casino & Gaming Platform',
		period: 'Jan 2023 – Present',
		tagline: 'Real-time backend engine powering 20+ encrypted multiplayer and RNG games.',
		summary:
			'Designed and scaled the core gaming backend for poker variants, slots, mines, and plinko with deterministic event settlement, encrypted WebSocket payloads, and resilient reconnect handling under peak load.',
		stack: ['Java 17/21', 'Spring Boot 3.x', 'Kafka', 'PostgreSQL', 'WebSocket', 'AES-256'],
		metrics: [
			{ value: '20+', label: 'Real-time games' },
			{ value: '<100 ms', label: 'Peak state response' },
			{ value: '50k+', label: 'Kafka events / day' }
		],
		highlights: [
			'Delivered backend services for 20+ real-time games (poker variants, slots, mines, plinko) maintaining sub-100 ms game-state response at peak load.',
			'Engineered WebSocket session management with AES-256 encrypted payloads, handling reconnect, heartbeat, and timeout recovery for thousands of live sessions.',
			'Implemented a partitioned Apache Kafka event bus for game results, prize payouts, and immutable audit logs processing 50k+ events daily.'
		],
		architectureNote:
			'Client actions travel over persistent WebSocket channels encrypted with AES-256. Stateless game orchestrators process moves using Java virtual threads, commit wallet deltas atomically, and emit partitioned Kafka events consumed independently by Settlement, Audit, and Analytics workers.',
		relatedGames: ['texas-holdem', 'omaha-tournament', 'slots', 'mines', 'plinko']
	},
	{
		id: 'wallet-backoffice-system',
		title: 'Player Back-Office & Digital Wallet System',
		period: 'Core Platform',
		tagline: 'Multi-tier financial ledger and 75+ screen operations portal with RBAC.',
		summary:
			'Built the financial backbone and operations suite handling point transfers, adjustments, refunds, loans, and hierarchical commission reporting across Admin, Distributor, Franchise, and Player tiers.',
		stack: ['Spring Boot', 'AngularJS 1.x', 'PostgreSQL', 'Spring Security', 'RBAC', 'Materialized Views'],
		metrics: [
			{ value: '75+', label: 'Admin portal screens' },
			{ value: '4 Tiers', label: 'Hierarchy RBAC' },
			{ value: '12s → 2s', label: 'Report load time' }
		],
		highlights: [
			'Implemented wallet and transaction operations (point transfers, adjustments, refunds, loans) backed by strict financial audit trails.',
			'Developed multi-level Admin, Distributor, Franchise, and Player management with paginated commission, turnover, and business reports supporting Excel export.',
			'Built the AngularJS 1.x admin portal featuring 75+ screens, role-based navigation menus, and automated idle-session timeout.',
			'Authored PostgreSQL analytical queries using window functions, CTEs, and materialized views for high-volume report generation.'
		],
		architectureNote:
			'Every wallet mutation writes a double-entry ledger record paired with idempotency keys and role-scoped authorization checks. Heavy analytical dashboards read from indexed PostgreSQL CTEs and refreshed materialized views to keep transactional tables contention-free.'
	},
	{
		id: 'recurring-tournament-scheduler',
		title: 'Recurring Tournament Scheduler',
		period: 'Automation Engine',
		tagline: 'Zero-duplicate Quartz orchestration for interval-based child tournaments.',
		summary:
			'Architected a fault-tolerant scheduling service that automatically spawns child tournament instances from root parent templates on configurable intervals with idempotent safeguards.',
		stack: ['Spring Boot', 'Quartz Scheduler', 'PostgreSQL', 'Apache Kafka'],
		metrics: [
			{ value: '0', label: 'Duplicates in 6 months' },
			{ value: 'Min/Hr/Day', label: 'Flexible intervals' },
			{ value: 'Instant', label: 'Admin chain-stop' }
		],
		highlights: [
			'Designed a Quartz-based scheduler that auto-spawns child tournaments on configurable intervals (minutes, hours, days) from a root parent configuration.',
			'Implemented idempotent duplicate prevention and instant admin chain-stop controls, achieving zero duplicate tournaments across 6+ months in production.'
		],
		architectureNote:
			'A parent template defines blind levels, buy-in rules, and recurrence intervals. Quartz triggers fire against transactional PostgreSQL unique constraints before publishing tournament-created events to Kafka so lobby nodes sync immediately without duplicates.',
		relatedGames: ['omaha-tournament', 'texas-holdem']
	}
];

export const skillGroups: SkillGroup[] = [
	{
		category: 'Languages',
		code: 'LANG',
		items: ['Java 17 / 21', 'SQL', 'JavaScript (ES6)'],
		accent: 'emerald'
	},
	{
		category: 'Backend & Frameworks',
		code: 'CORE',
		items: [
			'Spring Boot 3.x',
			'Spring MVC',
			'Spring Security',
			'Spring Data JPA',
			'Hibernate',
			'REST APIs',
			'Microservices',
			'Quartz Scheduler'
		],
		accent: 'emerald'
	},
	{
		category: 'Messaging & Real-Time',
		code: 'STREAM',
		items: [
			'Apache Kafka (Producers & Consumers)',
			'Topic Partitioning',
			'Event-Driven Design',
			'WebSocket at Scale',
			'Java Virtual Threads'
		],
		accent: 'gold'
	},
	{
		category: 'Security & Encryption',
		code: 'SEC',
		items: ['JWT', 'OAuth2', 'RBAC', 'AES-256 Payload Encryption'],
		accent: 'gold'
	},
	{
		category: 'Database & Tuning',
		code: 'DATA',
		items: [
			'PostgreSQL',
			'JDBC',
			'EXPLAIN ANALYZE',
			'Composite Indexes',
			'CTEs & Window Functions',
			'Materialized Views'
		],
		accent: 'neutral'
	},
	{
		category: 'DevOps & Tooling',
		code: 'OPS',
		items: ['Git (GitFlow)', 'Maven', 'Jenkins CI/CD', 'Docker (basic)', 'Tomcat', 'Postman', 'IntelliJ IDEA'],
		accent: 'neutral'
	},
	{
		category: 'Frontend (Working Knowledge)',
		code: 'UI',
		items: ['AngularJS 1.x', 'HTML5', 'CSS3', 'Bootstrap', 'Svelte (Portfolio)'],
		accent: 'neutral'
	},
	{
		category: 'AI-Assisted Development',
		code: 'AI',
		items: ['GitHub Copilot', 'ChatGPT', 'Claude'],
		accent: 'emerald'
	},
	{
		category: 'Engineering Practices',
		code: 'STD',
		items: ['Agile / Scrum', 'SOLID Principles', 'Design Patterns', 'Code Review'],
		accent: 'neutral'
	}
];
