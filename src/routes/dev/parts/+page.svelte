<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Drawing, { type DrawingName } from '$lib/components/Drawing.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Section from '$lib/components/Section.svelte';
	import { FACES, ICONS, type IconName } from '$lib/icons';
	const icons = Object.keys(ICONS) as IconName[];
	const faces = Object.keys(FACES) as IconName[];
	const drawings: DrawingName[] = ['mouse-and-laptop', 'mouse-waving', 'phone-with-magnifier', 'phone-with-magnifier-dark', 'two-phones', 'printer-and-router', 'clock', 'smartphone', 'padlock', 'unplugged-plug'];
</script>

{#each ['shell', 'ink'] as const as tone, t (tone)}
	{#each [0, 1, 2, 3] as i (i)}
		<Section {tone} top={t ? ((i + 1) as 1) : null} bottom={t ? ((i + 5) as 5) : null}>
			{#if i === 0}
				<div class="set">{#each icons as name (name)}<Icon {name} />{/each}</div>
				<div class="set">{#each icons as name (name)}<Icon {name} size="medium" />{/each}</div>
				<div class="set">{#each icons as name (name)}<Icon {name} size="row" />{/each}</div>
				<div class="set">{#each faces as name (name)}<Icon {name} size="device" />{/each}</div>
				<div class="set"><Button href="/">Main</Button><Button href="/" kind="second">Second</Button></div>
			{:else if i === 1}
				<div class="set">{#each drawings as name (name)}<div style="width:300px"><Drawing {name} /></div>{/each}</div>
			{:else}
				<p class="display">Display</p>
				<p class="heading">Heading</p>
				<p>Body <span class="strong">Strong</span></p>
			{/if}
		</Section>
	{/each}
{/each}

<style>
	.set {
		display: flex;
		flex-wrap: wrap;
		gap: 32px;
	}
</style>
