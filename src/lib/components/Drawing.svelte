<script lang="ts" module>
	/** Width and height of the desktop and the mobile file. */
	const SIZES = {
		'mouse-and-laptop': [744, 396, 360, 191],
		cable: [1440, 1004, 390, 789],
		'mouse-waving': [264, 264, 129, 129],
		'phone-with-magnifier': [464, 478, 198, 205],
		'phone-with-magnifier-dark': [464, 478, 268, 276],
		'two-phones': [602, 420, 344, 240],
		'printer-and-router': [660, 363, 342, 188],
		clock: [464, 478, 198, 205],
		smartphone: [444, 403, 198, 179],
		padlock: [464, 464, 198, 198],
		'unplugged-plug': [464, 478, 198, 205]
	} as const;
	export type DrawingName = keyof typeof SIZES;
</script>

<script lang="ts">
	let { name, lazy = true }: { name: DrawingName; lazy?: boolean } = $props();
	const s = $derived(SIZES[name]);
</script>

<picture aria-hidden="true">
	<source media="(min-width: 68.75em)" srcset="/drawings/{name}-desktop.svg" width={s[0]} height={s[1]} />
	<img src="/drawings/{name}-mobile.svg" alt="" width={s[2]} height={s[3]} loading={lazy ? 'lazy' : 'eager'} />
</picture>

<style>
	picture {
		display: block;
	}
	img {
		width: 100%;
		height: auto;
	}
</style>
