<script lang="ts">
	import type { Snippet } from 'svelte';
	let { tilt = 0, note = false, children }: { tilt?: number; note?: boolean; children: Snippet } = $props();
</script>

<div class={['paper', note && 'note']} style="--tilt:{tilt}deg">{@render children()}</div>

<style>
	.paper {
		--fg: var(--ink);
		--bg: var(--shell);
		--h: 22px;
		display: grid;
		gap: 0.75rem;
		width: 100%;
		max-width: 35rem;
		justify-self: end;
		padding: clamp(1.5rem, 1.2rem + 1.5vw, 2.75rem);
		padding-bottom: calc(clamp(1.5rem, 1.2rem + 1.5vw, 2.75rem) + var(--h));
		background: var(--bg);
		color: var(--fg);
		transform: rotate(var(--tilt));
		clip-path: polygon(
			0 0, 100% 0, 100% 100%, 96% calc(100% - 9px), 92% calc(100% - 3px), 87% calc(100% - 14px), 82% calc(100% - 5px),
			77% calc(100% - 16px), 71% calc(100% - 6px), 66% calc(100% - 13px), 60% calc(100% - 2px), 55% calc(100% - 15px),
			49% calc(100% - 7px), 44% calc(100% - 18px), 38% calc(100% - 5px), 33% calc(100% - 12px), 27% calc(100% - 3px),
			21% calc(100% - 17px), 16% calc(100% - 8px), 10% calc(100% - 20px), 5% calc(100% - 9px), 0 calc(100% - 14px)
		);
	}
	@media (max-width: 68.74em) {
		.paper {
			justify-self: start;
			width: calc(100% - 20px);
			margin-left: 4px;
		}
	}
	/* A phone with very large text. */
	@media (max-width: 19em) {
		.paper {
			width: 100%;
			margin-left: 0;
			padding: 0.75rem 0.75rem calc(0.75rem + var(--h));
			transform: none;
		}
	}
</style>
