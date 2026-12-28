# Brookline Tech Help: website design

Status: approved on 2026-12-28.

## Intent

Brookline Tech Help is a local service in Brookline, MA. The owner visits older people at home and
solves problems with computers, phones, tablets, internet, printers and fax machines.
The site must explain this in a few seconds and get the visitor to call.

## Goals

- An older person understands the offer and finds the phone number without a scroll.
- A busy adult child finds a page that speaks to them, and calls or writes for a parent.
- A new type of service is one new entry in a data file.
- People find the site through articles in a search engine. A new article is one new file.

## Non-goals

No form, booking, payment, accounts, database, API, analytics or cookies.

## Anti-goals

- The site makes older people feel foolish.
- The site makes claims that are not true. No invented reviews, customer counts or years.
- Stock photos appear as the owner or as real customers.

## Approaches

1. **Phone and email only.** Fast to launch. A person at work must call or write. PICKED by the owner.
2. Phone first, plus a request form on the parents page. Needs an email service.
3. Online booking and payment. Much more work, and hard for many older people.

## Voice

The site speaks as a company: "we", never "I". Only the "Happy to help!" and "In good hands"
sections name Rami, and the tear-off strips say "Call Rami to help".
It does not claim a team size or a history that is not true.

The visual design is in Figma: https://www.figma.com/design/bZS9gITn2xcxjwDiWW9cCI
The final direction is black and white. All pages are in the section "Direction 6, black and white".
Each page has a desktop frame (1440) and a mobile frame (390). The blue and yellow design and all older
versions are on the ARCHIVE page. Do not build from them.

## Facts

- Name: Brookline Tech Help. Domain: `brooklinetechhelp.com`.
- Phone: always written as (508) 360-7982. Email: `support@brooklinetechhelp.com`.
- Price: $75 an hour, one hour minimum. $37.50 for each extra 30 minutes.
- If the problem can't be fixed, the customer pays for the first hour only.
- Cancellation: free, at any time.
- The company is insured.
- Payment: card, check or cash, after the visit. The site takes no payments. Square is the proposal for cards.

## Pages

Figma holds the layout and the draft copy of each page.

- `/` for older people
- `/services`
- `/prices`
- `/security`: how to know that it is really us, how we protect you, and what to do about a scam
- `/parents`, "Get help for your parents"
- `/articles`: all articles, in groups by type
- `/articles/[slug]`: one article
- `/contact`, with no form
- `/terms` and `/privacy`, one shared template

There is also an error page (designed in Figma), `robots.txt` and `sitemap.xml`.

## Articles

There are two types at the start: "Security advisories" and "Guides". A new type is one new entry in a list.

- Each article is one Markdown file in the project, with a title, summary, date, type and source.
  There is no database and no admin page. To publish an article, add the file and deploy the site.
- The address of an article never changes after it is published.
- Each article has its own page title, description, share image and `Article` structured data.
  All articles are in `sitemap.xml`. There is also an RSS feed.
- An advisory has these parts: signs of the scam, what the real organization does, what to do, a note to
  print, and the source. All advisories use the padlock.
- Advisories are in our own words. Each one names its source and links to it. We do not copy the text or use
  the logos of the police or other organizations. Each one says that we are not part of them.
- The note shows our number with our name, so that nobody thinks that it is the number of the police
  or the fire department.
- The source of the first advisory is the Commonwealth Fusion Center of the Massachusetts State Police:
  https://www.mspnews.org/post/psa-impersonation-of-fire-department-officials-to-facilitate-fraud
- Figma shows one real advisory. The three guides in Figma are title ideas. Do not publish a guide before its
  text exists. If a type has no articles, the page does not show it.

## Look

Dark ink on a light shell color, with large type. The site looks like a printed poster with torn paper and small, calm
line drawings. The only color is in the patterns behind the drawings. Do not add sizes or text styles.

| Text style  | Weight    | Desktop | Mobile |
|-------------|-----------|---------|--------|
| Display     | ExtraBold | 168     | 64     |
| Heading     | ExtraBold | 64      | 46     |
| Body        | Regular   | 22      | 20     |
| Body strong | Bold      | 22      | 20     |

- Font: Atkinson Hyperlegible Next for all text. It is made for people with low vision.
- Colors: ink `#4A4841` and shell `#FFF9E6` for all text, backgrounds, buttons, paper and drawings.
  Shell is a very light yellow. Do not use pure white or pure black.
  They are the variables "Ink" and "Shell" in Figma.
- Rami's photo is black and white.
- Pattern colors, only behind drawings: gold `#BFA66B`, navy `#46557A`, sage `#9DB08A`, blue `#7FA3C0`,
  peach `#E3B796`.
- Side margin: 108 on desktop, 24 on mobile.
- Space above and below a section: 144 on desktop and 72 on mobile. Ink sections use 200 and 96,
  because the torn edges need the room.
- Buttons are square. There is one style for the main action and one for the second action.
- Icons are one set, in the same style as the drawings: round corners, round line ends and shell shapes.
  On ink sections the lines are in the shell color. There are no circles behind icons.
- The seven device icons on Home and Services have a small face and a pattern blob. Other icons do not.
- The current page is underlined in the desktop menu. Mobile has a full-screen menu.
- Each page ends with the same shell footer: "Let's talk", the phone number and the waving mouse.
  Build it as one shared component.
- The name is text only. There is no logo symbol.
- No eyebrows. No boxes inside boxes.
- One real person is shown: Rami, with a real photo. There are no stock photos.

### Torn paper

- **Section edges:** a ripped edge between shell and ink sections, 150 high on desktop and 60 on
  mobile. There are eight profiles, so that the transitions differ. Export them from Figma as SVG.
- **Dividing lines:** a torn line, 15 high on desktop and 9 on mobile, at 15% opacity.
- **Tear-off strips:** below the splash on Home, Contact and the error page. Each strip has "Call Rami to
  help" and the phone number. Some strips are torn off. The strips use CSS 3D transforms with
  the pivot at the top, and a perspective of 2400 on desktop and 1600 on mobile.

### Line width

Line widths are fixed in pixels. They do not grow with the size of a drawing or an icon.

| Use                       | Desktop | Mobile |
|---------------------------|---------|--------|
| Drawings and large icons  | 6       | 4      |
| Small icons next to text  | 3       | 2.5    |

Large icons are 72 or more on desktop, and 48 or more on mobile. Faces use a slightly thinner line.

### Drawings

The drawings are simple line drawings in a Japanese style: one line thickness, shell shapes, a very small
face and short arms. They have no legs. Behind each one is a soft blob with a thin star pattern
(asanoha) in one color. They are components in the Figma section "Drawings". Export them as SVG.

- Home: a mouse and a laptop. The mouse cable makes one big and one small loop, goes
  around the headline and ends in a USB plug.
  A worried laptop with a bug under a magnifying glass is further down the page, in the malware section.
- Home, Contact and Parents: two phones that hold hands.
- Services: a printer and a Wi-Fi router.
- Prices: an alarm clock.
- Contact: a modern smartphone with a speech bubble. Do not use old telephones in the drawings.
- Security: a padlock with a key.
- Page not found: an unplugged plug that shrugs.
- Footer: a mouse that waves.

## Hours and reviews

- We answer the phone Monday to Friday, 9 am to 6 pm, Eastern time.
- The reviews are real. The names are changed.

## Delight

- Parents: messages from a parent near the top get a happy ending before the footer.
- Prices: an example bill of $112.50 on torn paper, for one hour and 30 minutes.
- Security: a torn sheet to keep next to the phone. "Print this note" prints only the note.

First screen of a page, on desktop:

- Home: the headline is 168. The cable goes around it, and the drawing sits on it.
- All other pages: the headline is 128. The headline, the text and the buttons are on the left.
  The drawing is on the right, and its middle is the middle of the words.

Movement (proposal, not drawn in Figma):

- The header stays at the top. It is see-through, with a 12 px blur.
- On a low screen, the drawing and the headline get smaller. The call button stays on the first screen.
- Content below the screen moves in when the visitor scrolls to it. The top of each page shows at once.
- The device rows on Home open and close with a short movement.
- The tear-off strips move a little when the pointer goes over them.
- The happy ending on the parents page appears one message at a time, for 3 seconds in total. It plays once.
- Buttons and links respond to the pointer and to the keyboard in less than 200 ms.
- All text is in the page before any movement starts. Without JavaScript, everything is visible.
- If the visitor prefers reduced motion, nothing moves.
- No sound.

## Accessibility

- Body text is 20 px or more. All text is ink on shell or shell on ink (8.7:1).
- Drawings, patterns, torn edges and cables are decoration. Screen readers skip them.
- Only one tear-off strip is a link for the keyboard and for screen readers. The rest repeat it.
- Tap targets are 56 px high or more. The phone number is a `tel:` link and is always visible as text.
- The layout works at 200% zoom and with the keyboard. Motion obeys reduced-motion.

## Technical

- One SvelteKit app with adapter-node (adapter-netlify on Netlify), Svelte 5 and TypeScript, on Bun. Versions follow `marie-web`.
- Not a monorepo, because there is no API. It can become one later.
- Contact details come from `PUBLIC_PHONE`, `PUBLIC_EMAIL` and `PUBLIC_SITE_URL`.
  While a value is empty, the site shows a visible placeholder.
- Services are in `src/lib/services.ts`.
- The photo, the drawings and the fonts are served from the site itself. No visitor data goes to third parties.
- Deployment follows the `marie-web` pattern (PM2 and nginx on a droplet). It is a later step.

## Needed from the owner before launch

- The text of the first guides.
- Legal company name and address.
- Insurer and type of cover.
- The complaint and refund rule, and the limit of liability.
- Phone, email, payment and hosting providers, for the privacy policy.
- Confirmation of the promises on the Security page.
- An answer from an accountant about sales tax.
- A review of the legal pages by a lawyer.
- A trademark check of the name.
- The mailbox `support@brooklinetechhelp.com`.

## Left to the builder

Component structure, SVG export and the exact motion values. The copy, type and spacing come from Figma.
