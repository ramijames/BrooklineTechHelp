# Brookline Tech Help Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the approved website for Brookline Tech Help, with ten page types and articles from Markdown files.

**Architecture:** One SvelteKit app, rendered on the server. Contact details come from the environment, services come from a data file, and articles come from Markdown files. Shared components hold the torn paper, the drawings and the icons, so each page is mostly copy.

**Tech Stack:** Bun 1.3, SvelteKit 2, Svelte 5 (runes), TypeScript 6, Vite 8, adapter-node, `yaml`, `marked`, `bun test`.

**Spec:** `docs/superpowers/specs/2026-12-27-brookline-tech-help-design.md`

## Global Constraints

- The Figma file is the source for copy, type and spacing: fileKey `bZS9gITn2xcxjwDiWW9cCI`, section `45:457`. Copy each text exactly. Do not add claims.
- `../marie-web` is read only. Use the same dependency versions as `apps/ui/package.json` there.
- No form, booking, payment, account, database, API, analytics or cookies. No request to a third party.
- The phone number is always written `(508) 360-7982`. Links use `tel:+15083607982`.
- The company says "we". Only "Happy to help!", "In good hands" and the tear-off strips name Rami.
- Font: Atkinson Hyperlegible Next, self-hosted. Four text styles only: Display, Heading, Body, Body strong.
- Sizes, desktop at 1440 and mobile at 390: Display 168/64, Heading 64/46, Body 28/22. Side margin 108/24.
- Ink `#4A4841` and shell `#FFF9E6` (never pure black or pure white) and five pattern colors: `#BFA66B`, `#46557A`, `#9DB08A`, `#7FA3C0`, `#E3B796`.
- Line widths: 6 (desktop) and 4 (mobile) for drawings and large icons, 3 and 2.5 for small icons.
- The desktop layout starts at 1100 px. Text sizes are fluid between the two design widths.
- No eyebrows, no boxes inside boxes, no circles behind icons.
- Visible text is in Simplified Technical English only where Figma has it so. Figma copy wins.
- Do not add AI attribution to commits. Do not change the version number. Do not deploy.

## Review Focus

1. A contact value is missing in the environment: the page shows a visible placeholder and has no broken `tel:` or `mailto:` link. (Task 1)
2. An article file has a missing or wrong field: the build stops with the file name and the field name. (Task 2)
3. An address of an article does not exist: the friendly 404 page shows, with status 404. (Task 8)
4. JavaScript is off or motion is reduced: all text is visible and nothing moves. (Tasks 4 and 6)
5. The window is 320 px wide, or the zoom is 200%: no sideways scroll, and the phone number stays on one line. (Task 9)

## Figma map

| Page           | Desktop  | Mobile    | Route                         |
|----------------|----------|-----------|-------------------------------|
| Home           | `45:458` | `45:538`  | `/`                           |
| Services       | `61:443` | `61:1821` | `/services`                   |
| Prices         | `61:820` | `61:2198` | `/prices`                     |
| Contact        | `61:1134`| `61:2510` | `/contact`                    |
| Security       | `61:1502`| `61:2858` | `/security`                   |
| Parents        | `63:443` | `63:1548` | `/parents`                    |
| Terms          | `63:886` | `63:1987` | `/terms`                      |
| Privacy        | `63:1104`| `63:2201` | `/privacy`                    |
| Page not found | `63:1327`| `63:2420` | error page                    |
| Articles       | `67:15`  | `67:618`  | `/articles`                   |
| Advisory       | `67:310` | `67:910`  | `/articles/fire-inspector-scam` |
| Open menu      | none     | `63:2619` | all pages, mobile             |

Drawings (components) are in section `71:2`.

## File structure

```
src/app.html, src/app.css            document, text styles, colors, spacing
src/lib/site.ts                      contact details, menu, facts
src/lib/services.ts                  service list
src/lib/articles.ts                  parse, check and list articles
src/lib/icons.ts                     icon paths (from design/icons.js)
src/lib/seo.ts                       JSON-LD, sitemap and RSS strings
src/lib/components/                  Header, Footer, Seo, Section, TornLine, TearStrips,
                                     Drawing, Icon, IconRow, Button, Paper, Chat, LegalPage
src/content/articles/*.md            one file for each article
src/routes/...                       one folder for each route in the map
src/routes/sitemap.xml, rss.xml, robots.txt   +server.ts files
static/drawings, static/paper, static/photos  exported files
tests/site.test.ts                   starts the built site and reads the HTML
scripts/launch-check.ts              finds placeholders that remain
```

---

### Task 1: App skeleton and site details

**Files:**
- Create: `package.json`, `svelte.config.js`, `vite.config.ts`, `tsconfig.json`, `.gitignore`, `.env.example`, `src/app.html`, `src/lib/site.ts`, `src/routes/+layout.server.ts`, `src/routes/+page.svelte`
- Test: `src/lib/site.test.ts`

**Interfaces:**
- Produces:
  - `type Contact = { phone: string; phoneHref: string | null; email: string; emailHref: string | null; siteUrl: string }`
  - `makeContact(env: { PUBLIC_PHONE?: string; PUBLIC_EMAIL?: string; PUBLIC_SITE_URL?: string }): Contact`
  - `NAV: { href: string; label: string }[]` with Services, Prices, Security, Articles, Families (`/parents`), Contact, in this order
  - `+layout.server.ts` returns `{ contact: Contact }`, so each page reads `data.contact`

- [ ] **Step 1: Run `git init -b main` in the project root, then commit `docs/` and `design/`** with the message `docs: add design and plan`.

- [ ] **Step 2: Create the config files.** Copy the pattern of `../marie-web/apps/ui`, without a workspace and without `envDir`. Scripts: `dev` (port 5275), `build`, `start` (`PORT=4275 bun --env-file-if-exists=.env build/index.js`), `check`, `test` (`bun test`). Add `yaml` and `marked` as dependencies. `.env.example` has the three public values from the spec. Run `bun install`.

- [ ] **Step 3: Write the failing test**

```ts
import { expect, test } from 'bun:test';
import { makeContact, NAV } from './site';

test('formats the phone number and its link', () => {
  const c = makeContact({ PUBLIC_PHONE: '5083607982', PUBLIC_EMAIL: 'support@brooklinetechhelp.com', PUBLIC_SITE_URL: 'https://brooklinetechhelp.com/' });
  expect(c.phone).toBe('(508) 360-7982');
  expect(c.phoneHref).toBe('tel:+15083607982');
  expect(c.emailHref).toBe('mailto:support@brooklinetechhelp.com');
  expect(c.siteUrl).toBe('https://brooklinetechhelp.com');
});
test('accepts a number that is already formatted', () => {
  expect(makeContact({ PUBLIC_PHONE: '+1 (508) 360-7982' }).phoneHref).toBe('tel:+15083607982');
});
test('shows a placeholder and no link when a value is empty', () => {
  const c = makeContact({ PUBLIC_PHONE: '', PUBLIC_EMAIL: ' ' });
  expect([c.phone, c.phoneHref, c.email, c.emailHref]).toEqual(['[phone]', null, '[email]', null]);
  expect(c.siteUrl).toBe('http://localhost:5275');
});
test('menu order', () => {
  expect(NAV.map((n) => n.label)).toEqual(['Services', 'Prices', 'Security', 'Articles', 'Families', 'Contact']);
});
```

- [ ] **Step 4: Run `bun test src/lib/site.test.ts`.** Expected: FAIL, the module does not exist.
- [ ] **Step 5: Implement `src/lib/site.ts` and the layout load function.** Read the values from `$env/dynamic/public` in the load function only, so that `site.ts` has no SvelteKit import.
- [ ] **Step 6: Run `bun test`, `bun run check` and `bun run build`.** Expected: all pass.
- [ ] **Step 7: Commit** `feat: add app skeleton and site details`.

### Task 2: Services and articles data

**Files:**
- Create: `src/lib/services.ts`, `src/lib/articles.ts`, `src/lib/articles.server.ts`, `src/content/articles/fire-inspector-scam.md`
- Test: `src/lib/articles.test.ts`

**Interfaces:**
- Produces:
  - `type Service = { slug: string; title: string; icon: IconName; text: string; points: string[] }` and `SERVICES: Service[]` (the four in Figma), `ALSO: { title: string; icon: IconName; text: string }[]` (the six in Figma)
  - `ARTICLE_TYPES: { id: 'advisory' | 'guide'; title: string; intro?: string }[]` with "Security advisories" and "Guides"
  - `type Row = { icon: IconName; title: string; text: string }`
  - `type Article = { slug: string; title: string; summary: string; date: string; type: 'advisory' | 'guide'; icon: IconName; html: string; source?: { name: string; url: string }; signs?: Row[]; real?: { title: string; intro: string; items: Row[] }; todo?: { text: string; noteTitle: string; steps: string[] } }`
  - `parseArticle(path: string, raw: string): Article` (throws on a bad file)
  - `groupArticles(list: Article[]): { type: (typeof ARTICLE_TYPES)[number]; articles: Article[] }[]` (newest first, no empty types)
  - `articles.server.ts`: `getArticles(): Article[]`, from `import.meta.glob('/src/content/articles/*.md', { query: '?raw', import: 'default', eager: true })`
  - `IconName` is a string union in `src/lib/icons.ts`. Create that file here with the names in `design/icons.js`. Task 3 adds the component.

- [ ] **Step 1: Write the failing test**

```ts
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { groupArticles, parseArticle } from './articles';

const guide = (over = '') => `---\ntitle: T\nsummary: S\ndate: 2026-01-02\ntype: guide\nicon: lock\n${over}---\n\nHello **you**\n`;

test('parses a guide', () => {
  const a = parseArticle('/src/content/articles/my-guide.md', guide());
  expect(a.slug).toBe('my-guide');
  expect(a.date).toBe('2026-01-02');
  expect(a.html).toContain('<strong>you</strong>');
});
test('names the file and the field when a field is missing', () => {
  expect(() => parseArticle('/x/bad.md', '---\ntitle: T\n---\n')).toThrow(/bad\.md.*summary/);
});
test('refuses a wrong type and a wrong date', () => {
  expect(() => parseArticle('/x/a.md', guide().replace('type: guide', 'type: news'))).toThrow(/a\.md.*type/);
  expect(() => parseArticle('/x/a.md', guide().replace('2026-01-02', 'soon'))).toThrow(/a\.md.*date/);
});
test('an advisory must have a source, signs and steps', () => {
  expect(() => parseArticle('/x/a.md', guide().replace('type: guide', 'type: advisory'))).toThrow(/a\.md.*source/);
});
test('groups are newest first and hide empty types', () => {
  const a = parseArticle('/x/a.md', guide());
  const b = { ...a, slug: 'b', date: '2026-05-01' };
  const g = groupArticles([a, b]);
  expect(g.map((x) => x.type.id)).toEqual(['guide']);
  expect(g[0].articles.map((x) => x.slug)).toEqual(['b', 'a']);
});
test('the fire inspector advisory is complete', () => {
  const p = 'src/content/articles/fire-inspector-scam.md';
  const a = parseArticle(p, readFileSync(p, 'utf8'));
  expect(a.title).toBe('Fire inspector scam');
  expect(a.date).toBe('2026-12-17');
  expect(a.signs?.length).toBe(5);
  expect(a.todo?.steps).toEqual(['Ask for ID.', 'Call the fire station.', 'Tell the police.']);
  expect(a.source?.url).toBe('https://www.mspnews.org/post/psa-impersonation-of-fire-department-officials-to-facilitate-fraud');
});
```

- [ ] **Step 2: Run it.** Expected: FAIL, the module does not exist.
- [ ] **Step 3: Implement the files.** Parse the part between the `---` lines with `yaml`. Read the date as text, not as a `Date`, so that the time zone cannot change the day. Take the copy of the advisory from Figma `67:310`. Do not create guide files, because their text does not exist yet.
- [ ] **Step 4: Run `bun test`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add services and articles`.

### Task 3: Styles, exported files, icons and drawings

**Files:**
- Create: `src/app.css`, `src/lib/icons.ts` (paths), `src/lib/components/{Icon,Drawing,Button,Section,TornLine}.svelte`, `static/drawings/*.svg`, `static/paper/*.svg`, `static/photos/rami.webp`, `static/favicon.svg`, `static/og.png`, `src/routes/dev/parts/+page.svelte`
- Test: `src/lib/icons.test.ts`, `tests/assets.test.ts`

**Interfaces:**
- Consumes: `IconName` (Task 2), `design/icons.js`
- Produces:
  - CSS classes `.display`, `.heading`, `.body`, `.strong`, `.wrap` (side margin) and variables `--ink`, `--shell`, `--line`, `--line-small`
  - `<Icon name size="small|medium|row|device" />`: 40/32, 72/48, 96/56 and 120/56 px. `device` adds the face and the blob
  - `<Drawing name />` with names `mouse-and-laptop`, `cable`, `mouse-waving`, `phone-with-magnifier`, `two-phones`, `printer-and-router`, `clock`, `smartphone`, `padlock`, `unplugged-plug`. It renders `<picture aria-hidden="true">` with an empty `alt`
  - `<Section tone="shell|ink" top={1..8 | null} bottom={1..8 | null}>`: section with ripped edges
  - `<TornLine />`, `<Button href kind="main|second">`

- [ ] **Step 1: Write the failing tests**

```ts
// tests/assets.test.ts
import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
const names = ['mouse-and-laptop', 'cable', 'mouse-waving', 'phone-with-magnifier', 'two-phones', 'printer-and-router', 'clock', 'smartphone', 'padlock', 'unplugged-plug'];
for (const n of names) for (const v of ['desktop', 'mobile'])
  test(`${n}-${v}`, () => {
    const s = readFileSync(`static/drawings/${n}-${v}.svg`, 'utf8');
    expect(s).toContain('viewBox');
    expect(s).toContain(v === 'desktop' ? 'stroke-width="6"' : 'stroke-width="4"');
    expect(s).not.toMatch(/<image|href="http/);
    expect(s).not.toMatch(/"(white|black|#fff|#ffffff|#000|#000000)"/i);
  });
test('eight ripped edges', () => {
  for (let i = 1; i <= 8; i++) expect(readFileSync(`static/paper/edge-${i}.svg`, 'utf8')).toContain('<path');
});
```

```ts
// src/lib/icons.test.ts
import { expect, test } from 'bun:test';
import { ICONS } from './icons';
import { ALSO, SERVICES } from './services';
test('each service has an icon', () => {
  for (const s of [...SERVICES, ...ALSO]) expect(ICONS[s.icon]).toBeTruthy();
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Export from Figma.** Export the drawing instances on the pages, not the components, because the instances have the correct line widths. Export the cable from `45:459` and the mobile Home hero. Export eight different ripped edges and one torn line. Export Rami's photo as WebP, at most 200 KB. Make `og.png` (1200 x 630) from the Home hero. Make `favicon.svg` from the mouse.
- [ ] **Step 4: Write `app.css`.** Import the font from `@fontsource-variable/atkinson-hyperlegible-next`, Latin files only. If that package does not exist, take the OFL files from the Google Fonts repository. Sizes are linear between 390 and 1440 px, for example Display `clamp(3.25rem, 1.587rem + 9.905vw, 10.5rem)`. Use `rem` in each `clamp`, so that zoom works.
- [ ] **Step 5: Write the components.** `Icon` draws the paths on a 24 grid with `vector-effect="non-scaling-stroke"`, so that the line width is in pixels.
- [ ] **Step 6: Build `/dev/parts`** with every icon size, drawing, edge and button, on shell and on ink. The route returns 404 when `dev` from `$app/environment` is false.
- [ ] **Step 7: Run `bun test` and `bun run check`.** Then compare `/dev/parts` with Figma at 1440 and 390 px.
- [ ] **Step 8: Commit** `feat: add styles, icons and drawings`.

### Task 4: Header, footer, strips and paper

**Files:**
- Create: `src/lib/components/{Header,Footer,TearStrips,Paper,IconRow}.svelte`, `src/routes/+layout.svelte`, `tests/site.test.ts`, `tests/server.ts`

**Interfaces:**
- Consumes: `Contact`, `NAV`, Task 3 components
- Produces:
  - `<Header {contact} tone="shell|ink" />`, `<Footer {contact} />` (Footer is in the layout), `<TearStrips {contact} />`
  - `<Paper tilt={number}>`, `<IconRow icon title text href? />`
  - `tests/server.ts`: `startSite(): Promise<{ get(path: string): Promise<{ status: number; html: string }>; stop(): void }>`. It runs `build/index.js` on a free port with the three public values set. It stops only the process that it started.

- [ ] **Step 1: Write the failing test**

```ts
import { afterAll, beforeAll, expect, test } from 'bun:test';
import { startSite } from './server';
let site: Awaited<ReturnType<typeof startSite>>;
beforeAll(async () => { site = await startSite(); });
afterAll(() => site.stop());

test('each page has the menu, the number and the footer in the HTML', async () => {
  const { html, status } = await site.get('/');
  expect(status).toBe(200);
  expect(html).toContain('href="tel:+15083607982"');
  expect(html).toContain('Let’s talk');
  for (const h of ['/services', '/prices', '/security', '/articles', '/parents', '/contact', '/terms', '/privacy'])
    expect(html).toContain(`href="${h}"`);
});
test('only one strip is a link', async () => {
  const { html } = await site.get('/');
  expect(html.match(/<a[^>]*class="[^"]*strip/g)?.length).toBe(1);
});
```

- [ ] **Step 2: Run `bun run build && bun test tests`.** Expected: FAIL.
- [ ] **Step 3: Implement the components.** The mobile menu uses `<dialog>`. Without JavaScript, the "Menu" link goes to the footer, and the footer has a `<noscript>` list of the menu links. The current page has `aria-current="page"` and an underline. All strips except one have `aria-hidden="true"`. Strips move a maximum of 6 degrees on hover, and only with `prefers-reduced-motion: no-preference`.
- [ ] **Step 4: Run the tests again.** Expected: PASS. Compare the parts with Figma `45:458` and `63:2619`.
- [ ] **Step 5: Commit** `feat: add header, footer and paper parts`.

### Task 5: Home, Services, Prices and Contact

**Files:**
- Create: `src/routes/+page.svelte`, `src/routes/{services,prices,contact}/+page.svelte`, `src/lib/components/Seo.svelte`
- Modify: `tests/site.test.ts`

**Interfaces:**
- Consumes: all earlier components, `SERVICES`, `ALSO`
- Produces: `<Seo title description path image? jsonLd? />`: title, description, canonical address, Open Graph tags and JSON-LD

- [ ] **Step 1: Add the failing tests**

```ts
const pages: [string, string, string[]][] = [
  ['/', 'Computer help in your home', ['$75 an hour', 'Fully insured', 'Happy to help!', 'Have annoying tech? We can help.']],
  ['/services', 'Help with every device', ['Phones and tablets', 'Fax machines']],
  ['/prices', '$75 an hour', ['$37.50', '$112.50', 'You pay for the first hour only.', 'By card, check or cash.']],
  ['/contact', 'Let’s talk', ['Brookline, Massachusetts', 'mailto:support@brooklinetechhelp.com']]
];
const plain = (s: string) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
for (const [path, h1, texts] of pages)
  test(path, async () => {
    const { html, status } = await site.get(path);
    expect(status).toBe(200);
    const heads = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => plain(m[1]));
    expect(heads).toEqual([h1]);
    for (const t of texts) expect(html + plain(html)).toContain(t);
    expect(html).toContain(`<link rel="canonical" href="https://brooklinetechhelp.com${path === '/' ? '/' : path}"`);
    expect(html).toMatch(/<meta name="description" content="[^"]{50,160}"/);
    expect(html).not.toMatch(/<form|<script[^>]+src="http/);
  });
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Build the four pages** from the Figma map, section by section and in the same order. The Home page has `LocalBusiness` JSON-LD with the name, telephone, email, address (Brookline, MA, US) and `areaServed`. Do not add ratings or opening hours.
- [ ] **Step 4: Run the tests again.** Expected: PASS. Compare each page with Figma at 1440 and 390 px, and correct the differences.
- [ ] **Step 5: Commit** `feat: add home, services, prices and contact`.

### Task 6: Parents and Security

**Files:**
- Create: `src/routes/{parents,security}/+page.svelte`, `src/lib/components/Chat.svelte`
- Modify: `tests/site.test.ts`, `src/app.css` (print rules)

**Interfaces:**
- Produces: `<Chat time messages={{ from: 'mom' | 'you'; text: string }[]} animate={boolean} />`; the class `print-note` on `<body>` prints only `.note`

- [ ] **Step 1: Add the failing tests.** Add to `pages`:

```ts
  ['/parents', 'Computer help for your parents', ['And my screen looks different today.', 'Yes! Talk to you at 7.', 'What families ask us']],
  ['/security', 'Your security comes first', ['We never ask for gift cards', 'Print this note', 'Hang up.', 'ReportFraud.ftc.gov']],
```

and this test:

```ts
test('chat text is visible without JavaScript', async () => {
  const { html } = await site.get('/parents');
  expect(html).not.toMatch(/class="[^"]*\b(hidden|is-waiting)\b/);
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Build the pages.** `Chat` adds the waiting state only in the browser, when it scrolls into view and motion is allowed. The messages appear one at a time, for 3 seconds in total, and only once. "Print this note" calls `window.print()`. Hide this button without JavaScript.
- [ ] **Step 4: Run the tests again.** Expected: PASS. Compare with Figma. Look at the print preview: one page, with only the note and no background color.
- [ ] **Step 5: Commit** `feat: add parents and security`.

### Task 7: Terms and Privacy

**Files:**
- Create: `src/lib/components/LegalPage.svelte`, `src/routes/{terms,privacy}/+page.svelte`
- Modify: `tests/site.test.ts`

**Interfaces:**
- Produces: `<LegalPage title updated short={string[]} rows={{ title: string; text: string }[]} />`

- [ ] **Step 1: Add the failing tests.** Add to `pages`: `['/terms', 'Terms and conditions', ['The short version', '9. Law and changes to these terms']]` and `['/privacy', 'Privacy policy', ['The short version', 'We don’t sell your information']]`.
- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Build both pages.** Keep each `[placeholder]` exactly as in Figma. The owner and a lawyer fill them in later.
- [ ] **Step 4: Run the tests again.** Expected: PASS.
- [ ] **Step 5: Commit** `feat: add terms and privacy`.

### Task 8: Articles, error page and search files

**Files:**
- Create: `src/routes/articles/{+page.server.ts,+page.svelte}`, `src/routes/articles/[slug]/{+page.server.ts,+page.svelte}`, `src/routes/+error.svelte`, `src/lib/seo.ts`, `src/routes/{sitemap.xml,rss.xml,robots.txt}/+server.ts`
- Test: `src/lib/seo.test.ts`, `tests/site.test.ts`

**Interfaces:**
- Consumes: `getArticles`, `groupArticles`, `Article`
- Produces: `jsonLd(data: object): string`, `sitemap(siteUrl: string, items: { path: string; lastmod?: string }[]): string`, `rss(siteUrl: string, articles: Article[]): string`

- [ ] **Step 1: Write the failing tests**

```ts
// src/lib/seo.test.ts
import { expect, test } from 'bun:test';
import { jsonLd, rss, sitemap } from './seo';
test('a closing script tag cannot end the JSON-LD', () => {
  expect(jsonLd({ a: '</script>' })).not.toContain('</script>');
});
test('escapes XML', () => {
  expect(sitemap('https://x.com', [{ path: '/a&b' }])).toContain('<loc>https://x.com/a&amp;b</loc>');
  const a = { slug: 's', title: 'A & B', summary: '<b>', date: '2026-12-17', type: 'guide', icon: 'lock', html: '' } as const;
  expect(rss('https://x.com', [a])).toContain('<title>A &amp; B</title>');
});
```

```ts
// tests/site.test.ts
test('articles list and advisory', async () => {
  const list = await site.get('/articles');
  expect(list.html).toContain('href="/articles/fire-inspector-scam"');
  expect(list.html).not.toContain('Small things that you can do yourself');
  const { html } = await site.get('/articles/fire-inspector-scam');
  expect(html).toContain('"@type":"Article"');
  expect(html).toContain('We are not part of the police or the fire department.');
  expect(html).toContain('mspnews.org/post/psa-impersonation');
  expect(html).toContain('December 17, 2026');
});
test('an unknown address gives the friendly page', async () => {
  for (const p of ['/articles/nothing', '/nothing', '/dev/parts']) {
    const { status, html } = await site.get(p);
    expect(status).toBe(404);
    expect(html).toContain('You did nothing wrong.');
  }
});
test('search files', async () => {
  expect((await site.get('/sitemap.xml')).html).toContain('/articles/fire-inspector-scam');
  expect((await site.get('/robots.txt')).html).toContain('Sitemap: https://brooklinetechhelp.com/sitemap.xml');
  expect((await site.get('/rss.xml')).html).toContain('Fire inspector scam');
});
```

- [ ] **Step 2: Run them.** Expected: FAIL.
- [ ] **Step 3: Implement.** An advisory uses the layout of Figma `67:310`. A guide uses the same hero, then its text at Body size with a maximum width of 900 px, then the footer. For errors that are not 404, `+error.svelte` shows "Something is wrong on our side" and the phone number.
- [ ] **Step 4: Run the tests again.** Expected: PASS. Compare with Figma.
- [ ] **Step 5: Commit** `feat: add articles, error page and search files`.

### Task 9: Full check and launch check

**Files:**
- Create: `scripts/launch-check.ts`, `README.md`
- Modify: `package.json` (script `launch-check`), any file with a fault

- [ ] **Step 1: Write `scripts/launch-check.ts`.** It starts the built site with `startSite`, reads each page in the sitemap, and finds text that matches `/\[[A-Za-z][^\]]*\]/` outside tags and scripts. It prints the page and the placeholder. It ends with code 1 if it finds one.
- [ ] **Step 2: Run `bun run launch-check`.** Expected now: code 1, with a list of the placeholders in Contact, Terms and Privacy. This is correct before launch.
- [ ] **Step 3: Look at each page in the browser** at 320, 390, 768, 1100 and 1440 px. On each page, run `document.documentElement.scrollWidth <= innerWidth`. Expected: `true`. The phone number is on one line at each width.
- [ ] **Step 4: Check the keyboard and zoom.** Go through each page with the Tab key. The focus is always visible, and the menu closes with Escape. At 200% zoom, no text is cut. Each button is 56 px high or more.
- [ ] **Step 5: Check reduced motion and no JavaScript.** Nothing moves, and all text is visible.
- [ ] **Step 6: Write the README**: how to start, test and build the site, how to add an article, how to add a service, and what `launch-check` does.
- [ ] **Step 7: Run `bun test`, `bun run check` and `bun run build`.** Expected: all pass.
- [ ] **Step 8: Commit** `chore: add launch check and README`.

## Not in this plan

- Deployment. It is a later step, and it needs its own approval.
- The text of the guides. The Guides group appears when the first guide file exists.
- The facts in "Needed from the owner before launch" in the spec.
