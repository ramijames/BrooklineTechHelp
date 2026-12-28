<script lang="ts">
	type Message = { from: 'mom' | 'you'; text: string };
	let { time, messages, animate = true }: { time: string; messages: Message[]; animate?: boolean } = $props();

	let box: HTMLElement;
	// The number of visible messages. The server and browsers without JavaScript show all.
	let shown = $state(Infinity);

	$effect(() => {
		if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (box.getBoundingClientRect().top < innerHeight) return;
		const total = messages.length;
		let timer: ReturnType<typeof setInterval>;
		shown = 0;
		const seen = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				seen.disconnect();
				shown = 1;
				timer = setInterval(() => {
					shown += 1;
					if (shown >= total) clearInterval(timer);
				}, 3000 / total);
			},
			{ threshold: 0.3 }
		);
		seen.observe(box);
		return () => {
			seen.disconnect();
			clearInterval(timer);
			shown = Infinity;
		};
	});
</script>

<div class="chat" bind:this={box}>
	<p class="strong time">{time}</p>
	<ul>
		{#each messages as m, i (i)}
			<li class={[m.from, i >= shown && 'is-waiting']}><span class="for-readers">{m.from === 'mom' ? 'Mom:' : 'You:'}</span> {m.text}</li>
		{/each}
	</ul>
</div>

<style>
	.chat {
		display: grid;
		gap: 12px;
		width: 100%;
		max-width: 35rem;
	}
	.time {
		text-align: center;
	}
	ul {
		display: grid;
		gap: 12px;
	}
	li {
		position: relative;
		justify-self: start;
		max-width: 86%;
		padding: 12px 26px;
		border: 4px solid var(--fg);
		border-radius: 28px 28px 28px 4px;
	}
	.you {
		justify-self: end;
		border-radius: 28px 28px 4px 28px;
		background: var(--fg);
		color: var(--bg);
	}
	:global(.ink) .mom {
		background: var(--fg);
		color: var(--bg);
	}
	:global(.ink) .you {
		background: none;
		color: var(--fg);
	}
	@media (prefers-reduced-motion: no-preference) {
		li {
			transition:
				opacity 0.3s ease-out,
				transform 0.3s ease-out;
		}
		.is-waiting {
			opacity: 0;
			transform: translateY(12px);
		}
	}
	@media print {
		li {
			opacity: 1 !important;
		}
	}
</style>
