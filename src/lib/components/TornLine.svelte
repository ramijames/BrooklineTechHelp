<span class="torn" aria-hidden="true"></span>

<style>
	.torn {
		display: block;
		height: var(--torn);
		background: var(--fg);
		opacity: 0.15;
		-webkit-mask: url('/paper/line.svg') center / 100% 100% no-repeat;
		mask: url('/paper/line.svg') center / 100% 100% no-repeat;
	}
	@media print {
		.torn {
			height: 0;
			opacity: 1;
			border-top: 3px solid;
			background: none;
			-webkit-mask: none;
			mask: none;
		}
	}
</style>
