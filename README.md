# Brookline Tech Help

The website of Brookline Tech Help: computer help at home in Brookline, Massachusetts.
It is one SvelteKit app. It has no database, no forms and no cookies.

## Start

```sh
cp .env.example .env
bun install
bun run dev      # http://localhost:5275
```

`.env` holds the phone number, the email address and the site address.
If a value is empty, the site shows a placeholder and no broken link.

## Test and build

```sh
bun run check
bun run build
bun test         # needs a new build, because it starts the built site
bun run start    # http://localhost:4275
```

## Add an article

Make a Markdown file in `src/content/articles/`. The file name is the address of the article.
Do not change the name after you publish it.

```md
---
title: Make the text on your phone bigger
summary: For iPhone and Android phones.
date: 2027-01-15
type: guide
icon: text
---

Write the text here.
```

- `type` is `guide` or `advisory`. A type with no articles does not show on the site.
- `icon` is a name from `src/lib/icons.ts`.
- An advisory also needs `source`, `signs`, `real` and `todo`. Copy `fire-inspector-scam.md` as a start.
- If a field is missing or wrong, the build stops and names the file and the field.

## Add a service

Edit `src/lib/services.ts`:

- `SERVICES` is the list of devices. The home page and the Services page both show it.
- `ALSO` is the list "We can also help you with" on the Services page.

## Before launch

`bun run launch-check` lists each `[placeholder]` that still needs a fact from the owner.
Run it after a build.

## Put it on Netlify

`netlify.toml` holds the build command and the public settings. Import the GitHub repository in Netlify. No other setup is necessary.
On Netlify, the phone number, the email address and the site address come from `netlify.toml`, not from `.env`.
After a change, deploy again. Netlify keeps each page until the next deploy.

## Look at the parts

In development, `/dev/parts` shows all icons, drawings, buttons and paper edges.
