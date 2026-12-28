import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	define: {
		__NETLIFY_ENV__: JSON.stringify(
			process.env.NETLIFY ? Object.fromEntries(Object.entries(process.env).filter(([name]) => name.startsWith('PUBLIC_'))) : {}
		)
	}, plugins: [sveltekit()] });
