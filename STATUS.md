# STATUS

## What was built

A beginner manual and static HTML site on free AI image generators for book covers and marketing, published by Asdale Dynamics, LLC.

Files:
- `idea.md` — quality-gate idea record (VERDICT: BUILD)
- `README.md` — overview, Usage section with copy-paste commands, credit to Asdale Dynamics, LLC
- `LICENSE` — MIT License, copyright line exactly "Copyright (c) 2026 Asdale Dynamics, LLC"
- `docs/01-free-ai-image-generators.md` — free generators, what "free" means, tool comparison, step-by-step first image
- `docs/02-prompts-and-styles-for-book-covers.md` — prompt anatomy, genre and marketing examples, style names, negative prompts, aspect ratios, printable worksheet text, step-by-step workflow
- `docs/03-keeping-rights-and-commercial-use.md` — copyright basics, commercial-use table by generator, Amazon KDP disclosure, pre-publication checklist, not-legal-advice disclaimer
- `site/index.html` — landing page with local navigation and usage instructions
- `site/generators.html`, `site/prompts.html`, `site/rights.html`, `site/worksheet.html` — static HTML versions of the guides; worksheet page is print-friendly via `@media print`
- `package.json` — `"test": "node --test"`
- `test/guide.test.js` — 9 automated offline tests
- `STATUS.md` — this file

## How to run it

Open the site in a browser:

```
open site/index.html
```

or read the Markdown guides directly in `docs/`.

Run the automated test suite offline:

```
npm install
npm test
```

All 9 tests pass: LICENSE copyright line, README Usage section and credit, 3+ docs with 3000+ combined words, no stubs/TODOs/placeholder content, no API keys or secrets, all local links in docs and site resolve.

## Verification results

- `npm test`: 9/9 passing (see last run above)
- Combined docs word count: 3000+ words across 3 markdown guides
- Local links: every relative link in `docs/*.md` and `site/*.html` resolves to an existing file
- LICENSE: MIT, exact copyright line "Copyright (c) 2026 Asdale Dynamics, LLC" present
- README: Usage section with copy-paste commands (`open site/index.html`, `npm install`, `npm test`), credits Asdale Dynamics, LLC
- No `.github/workflows` files, no secrets or personal data in any file

## Known gaps

- The HTML site pages are static copies of the Markdown guides; edits to a guide must be copied to its HTML page by hand.
- The rights guide is educational information only, not legal advice; platform policies (Amazon KDP, etc.) and image-generator terms change over time and must be rechecked before publishing.
- No CI workflows were added, by design per project rules.
- No build step is required; the site opens directly from the file system.
