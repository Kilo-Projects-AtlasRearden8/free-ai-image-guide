# Free AI Image Generators for Book Covers and Marketing

A beginner manual and static HTML site for indie authors and small-business marketers who want free AI-generated book covers and marketing images — plain English, step by step, with a printable prompt worksheet. Published by Asdale Dynamics, LLC.

## What is inside

- `docs/01-free-ai-image-generators.md` — free AI image generators, what "free" means, and how to choose one
- `docs/02-prompts-and-styles-for-book-covers.md` — prompt anatomy, genre examples, style names, and a prompt worksheet
- `docs/03-keeping-rights-and-commercial-use.md` — copyright basics, Amazon KDP disclosure, and a pre-publication checklist
- `site/` — static HTML version of the manual, including a printable worksheet page
- `test/guide.test.js` — automated offline tests

## Usage

Open the manual in your browser:

```bash
# Option 1: open the site landing page directly
open site/index.html

# Option 2: if you do not have the `open` command
xdg-open site/index.html

# Option 3: read any guide directly in your text editor or browser
open docs/01-free-ai-image-generators.md
```

Work through the guides in order: generators, then prompts and styles, then rights and commercial use. Print `site/worksheet.html` and fill it out by hand before generating your cover images.

Nothing in this project requires an account, an API key, a subscription, or personal data.

## Run the tests

```bash
npm install
npm test
```

Tests verify the docs, links, README, LICENSE, and that no stub or template content remains, and run fully offline.

## Rights and credit

This manual is educational information only, not legal advice. Before you publish an AI-generated book cover, check the terms of your image generator and the rules of your publishing platform (for example, Amazon KDP's AI content disclosure).

Copyright (c) 2026 Asdale Dynamics, LLC. Published and credited to Asdale Dynamics, LLC — Indiana, formed October 2026. Dylan Asdale is a registered nurse turned AI author; his book The Massive AI Manual and hub site dylanasdale.github.io explain AI plainly, step by step, never condescending.

## License

MIT License. See LICENSE.
