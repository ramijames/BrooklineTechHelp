<script lang="ts">
	import { FACES, ICONS, type IconName } from '$lib/icons';

	type Size = 'small' | 'medium' | 'row' | 'device';
	let { name, size = 'small' }: { name: IconName; size?: Size } = $props();

	const SHAPES: Partial<Record<IconName, string>> = {
		laptop: 'blue', phone: 'peach', tablet: 'gold', router: 'sage', tv: 'navy', printer: 'sage', fax: 'gold'
	};
	const face = $derived(size === 'device' || name === 'smile' ? FACES[name] : undefined);
</script>

<span class="icon {size}" aria-hidden="true">
	{#if size === 'device' && SHAPES[name]}
		<img src="/drawings/shape-{SHAPES[name]}.svg" alt="" loading="lazy" />
	{/if}
	<svg viewBox="0 0 24 24">
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html ICONS[name]}
		{#if face}
			<g transform="translate({face[0]} {face[1]}) scale({face[2]})">
				<ellipse class="eye" cx="-3.3" rx="0.72" ry="0.95" />
				<ellipse class="eye" cx="3.3" rx="0.72" ry="0.95" />
				<path class="mouth" d="M-1.7 1.7q.85 1.3 1.7 0q.85 1.3 1.7 0" />
			</g>
		{/if}
	</svg>
</span>

<style>
	.icon {
		position: relative;
		display: block;
		flex: none;
		width: var(--size);
		height: var(--size);
		--width: var(--line);
	}
	.small {
		--size: 32px;
		--width: var(--line-small);
	}
	.medium {
		--size: 48px;
	}
	.row,
	.device {
		--size: 56px;
	}
	@media (min-width: 68.75em) {
		.small {
			--size: 40px;
		}
		.medium {
			--size: 72px;
		}
		.row {
			--size: 96px;
		}
		.device {
			--size: 120px;
		}
	}
	img {
		position: absolute;
		left: -23%;
		top: 16%;
		width: 92%;
	}
	svg {
		position: relative;
		display: block;
		width: 100%;
		height: 100%;
		overflow: visible;
		fill: var(--bg);
		stroke: var(--fg);
		stroke-width: var(--width);
		stroke-linecap: round;
		stroke-linejoin: round;
	}
	svg :global(*) {
		vector-effect: non-scaling-stroke;
	}
	.eye {
		fill: var(--fg);
		stroke: none;
	}
	.mouth {
		fill: none;
		stroke-width: calc(var(--width) * 0.72);
	}
</style>
