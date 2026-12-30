<script lang="ts">
	import { Mail, Phone, Linkedin, MapPin, Copy, Send, ArrowUpRight } from 'lucide-svelte';
	import { profile } from '$lib/data/profile';
	import { showToast } from '$lib/stores/toast';

	let senderName = $state('');
	let senderEmail = $state('');
	let message = $state('');

	async function copyText(text: string, label: string) {
		try {
			await navigator.clipboard.writeText(text);
			showToast(`${label} copied to clipboard`);
		} catch {
			showToast(text);
		}
	}

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName || 'Recruiter'}`);
		const body = encodeURIComponent(
			`Hi Sowmya,\n\n${message}\n\nBest regards,\n${senderName}\n${senderEmail}`
		);
		window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
		showToast('Opening your email client…');
	}
</script>

<section class="section" id="contact">
	<div class="container">
		<div class="contact-shell">
			<div class="contact-info">
				<span class="eyebrow">Get In Touch</span>
				<h2 class="contact-title">Let's build resilient backend systems together.</h2>
				<p class="contact-desc">
					I'm serving my notice period and available from <strong>1 February 2027</strong> for
					Java Backend, Spring Boot Microservices, and real-time distributed systems roles.
				</p>

				<div class="channel-list">
					<div class="channel-card">
						<div class="channel-icon emerald"><Mail size={18} /></div>
						<div class="channel-body">
							<span class="channel-label mono">Email</span>
							<a href="mailto:{profile.email}" class="channel-value">{profile.email}</a>
						</div>
						<button
							type="button"
							class="copy-btn"
							aria-label="Copy email"
							onclick={() => copyText(profile.email, 'Email')}
						>
							<Copy size={15} />
						</button>
					</div>

					<div class="channel-card">
						<div class="channel-icon gold"><Phone size={18} /></div>
						<div class="channel-body">
							<span class="channel-label mono">Phone</span>
							<a href="tel:{profile.phone}" class="channel-value">{profile.phone}</a>
						</div>
						<button
							type="button"
							class="copy-btn"
							aria-label="Copy phone number"
							onclick={() => copyText(profile.phone, 'Phone number')}
						>
							<Copy size={15} />
						</button>
					</div>

					<a
						href={profile.linkedin}
						target="_blank"
						rel="noopener noreferrer"
						class="channel-card clickable"
					>
						<div class="channel-icon emerald"><Linkedin size={18} /></div>
						<div class="channel-body">
							<span class="channel-label mono">LinkedIn</span>
							<span class="channel-value">{profile.linkedinLabel}</span>
						</div>
						<span class="copy-btn" aria-hidden="true"><ArrowUpRight size={16} /></span>
					</a>

					<div class="channel-card">
						<div class="channel-icon neutral"><MapPin size={18} /></div>
						<div class="channel-body">
							<span class="channel-label mono">Location</span>
							<span class="channel-value">{profile.location}</span>
						</div>
					</div>
				</div>
			</div>

			<form class="contact-form" onsubmit={handleSubmit}>
				<div class="form-head">
					<h3>Send a quick message</h3>
					<p>Reaches me directly at <span class="mono">{profile.email}</span></p>
				</div>

				<label class="field">
					<span class="field-label mono">Your Name</span>
					<input
						type="text"
						bind:value={senderName}
						placeholder="e.g. Priya Sharma"
						required
					/>
				</label>

				<label class="field">
					<span class="field-label mono">Work Email</span>
					<input
						type="email"
						bind:value={senderEmail}
						placeholder="you@company.com"
						required
					/>
				</label>

				<label class="field">
					<span class="field-label mono">Role / Message</span>
					<textarea
						rows="4"
						bind:value={message}
						placeholder="Tell me about the team, role, or backend challenge…"
						required
					></textarea>
				</label>

				<button type="submit" class="btn btn-primary" style="width: 100%;">
					<Send size={16} />
					<span>Compose Email</span>
				</button>
			</form>
		</div>
	</div>
</section>

<style>
	.contact-shell {
		padding: clamp(1.75rem, 4vw, 3rem);
		border-radius: 26px;
		background:
			radial-gradient(ellipse 70% 80% at 10% 0%, rgba(16, 185, 129, 0.09), transparent 60%),
			linear-gradient(170deg, rgba(18, 22, 31, 0.94), rgba(10, 13, 19, 0.98));
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-card);
		display: grid;
		grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
		gap: clamp(2rem, 4vw, 3.5rem);
		align-items: start;
	}

	.contact-info {
		display: flex;
		flex-direction: column;
		gap: 1.15rem;
	}

	.contact-title {
		font-size: clamp(1.85rem, 3.4vw, 2.5rem);
		font-weight: 700;
		line-height: 1.12;
	}

	.contact-desc {
		font-size: 0.98rem;
		color: var(--text-secondary);
		line-height: 1.68;
		max-width: 48ch;
	}

	.contact-desc strong {
		color: var(--text-primary);
		font-weight: 600;
	}

	.channel-list {
		display: flex;
		flex-direction: column;
		gap: 0.7rem;
		margin-top: 0.4rem;
	}

	.channel-card {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding: 0.85rem 1rem;
		border-radius: var(--radius-md);
		background: rgba(255, 255, 255, 0.03);
		border: 1px solid var(--border-hairline);
		transition: border-color var(--transition-fast), background-color var(--transition-fast);
	}

	.channel-card:hover {
		border-color: var(--border-subtle);
		background: rgba(255, 255, 255, 0.045);
	}

	.channel-card.clickable:hover {
		border-color: var(--border-accent);
	}

	.channel-icon {
		width: 38px;
		height: 38px;
		border-radius: 10px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
	}

	.channel-icon.emerald {
		background: var(--emerald-soft);
		color: var(--emerald-bright);
	}

	.channel-icon.gold {
		background: var(--gold-soft);
		color: var(--gold-bright);
	}

	.channel-icon.neutral {
		background: rgba(255, 255, 255, 0.06);
		color: var(--text-secondary);
	}

	.channel-body {
		display: flex;
		flex-direction: column;
		min-width: 0;
		flex: 1;
	}

	.channel-label {
		font-size: 0.68rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.channel-value {
		font-size: 0.92rem;
		font-weight: 500;
		color: var(--text-primary);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.copy-btn {
		width: 34px;
		height: 34px;
		border-radius: 8px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		background: rgba(255, 255, 255, 0.04);
		border: 1px solid var(--border-hairline);
		color: var(--text-secondary);
		cursor: pointer;
		flex-shrink: 0;
		transition: color var(--transition-fast), border-color var(--transition-fast);
	}

	.copy-btn:hover {
		color: var(--emerald-bright);
		border-color: var(--border-accent);
	}

	.contact-form {
		padding: 1.55rem;
		border-radius: var(--radius-lg);
		background: rgba(8, 10, 14, 0.65);
		border: 1px solid var(--border-hairline);
		display: flex;
		flex-direction: column;
		gap: 1.05rem;
	}

	.form-head h3 {
		font-size: 1.2rem;
		margin-bottom: 0.2rem;
	}

	.form-head p {
		font-size: 0.82rem;
		color: var(--text-muted);
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.42rem;
	}

	.field-label {
		font-size: 0.71rem;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-secondary);
	}

	.field input,
	.field textarea {
		width: 100%;
		padding: 0.78rem 0.92rem;
		border-radius: var(--radius-sm);
		background: rgba(255, 255, 255, 0.035);
		border: 1px solid var(--border-subtle);
		font-size: 0.92rem;
		color: var(--text-primary);
		transition: border-color var(--transition-fast), background-color var(--transition-fast);
		resize: vertical;
	}

	.field input::placeholder,
	.field textarea::placeholder {
		color: var(--text-muted);
	}

	.field input:focus,
	.field textarea:focus {
		outline: none;
		border-color: var(--emerald);
		background: rgba(16, 185, 129, 0.04);
	}

	@media (max-width: 900px) {
		.contact-shell {
			grid-template-columns: 1fr;
		}
	}
</style>
