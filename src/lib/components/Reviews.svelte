<script lang="ts">
	import { NAMES_CHANGED, type Review } from '$lib/reviews';
	import Paper from './Paper.svelte';
	/** Two or three reviews on torn paper. Use it in a dark section. */
	let { items }: { items: Review[] } = $props();
	const TILTS = [-2, 1.5, -1];
</script>

<ul style="--count:{items.length}">
	{#each items as r, i (r.name)}
		<li>
			<Paper tilt={TILTS[i % 3]}>
				<figure>
					<blockquote>“{r.text}”</blockquote>
					<figcaption><span class="strong">{r.name}</span><br />{r.date}</figcaption>
				</figure>
			</Paper>
		</li>
	{/each}
</ul>
<p>{NAMES_CHANGED}</p>

<style>
	ul,
	figure {
		display: grid;
		gap: 2rem;
	}
	li {
		display: grid;
	}
	figure {
		gap: 1.25rem;
		align-content: space-between;
	}
	@media (min-width: 68.75em) {
		ul {
			grid-template-columns: repeat(var(--count), 1fr);
		}
	}
</style>
