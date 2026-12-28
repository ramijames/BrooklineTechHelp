import netlify from '@sveltejs/adapter-netlify';
import node from '@sveltejs/adapter-node';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	compilerOptions: {
		// Runes mode for the project code. Libraries keep their own mode.
		runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
	},
	kit: {
		// Netlify sets NETLIFY during its build. Everywhere else, the build is a Node server for "bun run start" and the tests.
		adapter: process.env.NETLIFY ? netlify() : node({ out: 'build' }),
		// Inline small CSS chunks, so the first paint needs no extra request.
		inlineStyleThreshold: 20480
	}
};

export default config;
