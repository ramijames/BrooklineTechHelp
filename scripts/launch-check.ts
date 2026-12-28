/** Finds the [placeholders] that remain on the built site. Ends with code 1 if it finds one. */
import { startSite } from '../tests/server';

const site = await startSite();
let found = 0;
try {
	const map = (await site.get('/sitemap.xml')).html;
	const paths = [...map.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/');
	if (paths.length === 0) throw new Error('The sitemap has no pages.');
	for (const path of paths) {
		const { html, status } = await site.get(path);
		if (status !== 200) {
			console.log(`${path}  status ${status}`);
			found++;
		}
		const text = html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ');
		for (const p of new Set(text.match(/\[[A-Za-z][^\]]*\]/g))) {
			console.log(`${path}  ${p}`);
			found++;
		}
	}
	console.log(found ? `\n${found} items to complete before launch.` : 'No placeholders. The text is ready for launch.');
} finally {
	site.stop();
}
process.exit(found ? 1 : 0);
