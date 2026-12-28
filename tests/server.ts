/** Starts the built site on a free port. It stops only the process that it started. */
export async function startSite(env: Record<string, string> = {}) {
	const probe = Bun.serve({ port: 0, fetch: () => new Response() });
	const port = probe.port;
	await probe.stop(true);
	const proc = Bun.spawn(['bun', 'build/index.js'], {
		env: {
			PATH: process.env.PATH ?? '',
			PORT: String(port),
			HOST: '127.0.0.1',
			PUBLIC_PHONE: '5083607982',
			PUBLIC_EMAIL: 'support@brooklinetechhelp.com',
			PUBLIC_SITE_URL: 'https://brooklinetechhelp.com',
			...env
		},
		stdout: 'ignore',
		stderr: 'inherit'
	});
	const base = `http://127.0.0.1:${port}`;
	for (let i = 0; ; i++) {
		try {
			await fetch(`${base}/robots.txt`, { signal: AbortSignal.timeout(1000) });
			break;
		} catch (e) {
			if (i > 50 || proc.exitCode !== null) {
				proc.kill();
				throw new Error('The built site did not start. Run "bun run build" first.', { cause: e });
			}
			await Bun.sleep(100);
		}
	}
	return {
		base,
		async get(path: string) {
			const res = await fetch(base + path);
			return { status: res.status, html: await res.text() };
		},
		stop: () => proc.kill()
	};
}
