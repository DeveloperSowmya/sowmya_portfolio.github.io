<script lang="ts">
	import Hero from '$lib/components/Hero.svelte';
	import MetricsStrip from '$lib/components/MetricsStrip.svelte';
	import GamesShowcase from '$lib/components/GamesShowcase.svelte';
	import ProjectsSection from '$lib/components/ProjectsSection.svelte';
	import ExperienceSection from '$lib/components/ExperienceSection.svelte';
	import SkillsSection from '$lib/components/SkillsSection.svelte';
	import ContactSection from '$lib/components/ContactSection.svelte';
</script>

<svelte:head>
	<title>B. Sowmya — Java Backend Developer & Real-Time Gaming Systems</title>
</svelte:head>

<Hero />
<MetricsStrip />
<div class="divider"></div>
<GamesShowcase />
<div class="divider"></div>
<ProjectsSection />
<div class="divider"></div>
<ExperienceSection />
<div class="divider"></div>
<SkillsSection />
<div class="divider"></div>
<ContactSection />
