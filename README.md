# Color Atlas World Indexing

SEO and indexing assets for [Color Atlas World](https://coloratlasworld.com).

This repository keeps crawl and indexing files separate from the main app code so they can be reviewed, refreshed, and submitted to search engines cleanly.

## Included

- `public/sitemap.xml` - full sitemap for the homepage and every country profile currently in the dataset.
- `public/sitemap-countries.xml` - country profile sitemap, ready to split later if needed.
- `public/sitemap-index.xml` - sitemap index for future expansion.
- `public/robots.txt` - crawl rules that allow the public atlas and block private analytics/API paths.
- `data/countries.json` - compact source list used to generate country URLs.
- `scripts/build-sitemap.mjs` - generator for rebuilding sitemap files.
- `docs/indexing-plan.md` - checklist for full indexing.

## Current Coverage

- Canonical domain: `https://coloratlasworld.com`
- Indexed URLs prepared: `205`
- Country profile URLs prepared: `204`
- Last generated: `2026-08-12`

## Deploy Notes

For best indexing, these files should be served from the same domain as the site:

- `https://coloratlasworld.com/robots.txt`
- `https://coloratlasworld.com/sitemap.xml`
- `https://coloratlasworld.com/sitemap-countries.xml`
- `https://coloratlasworld.com/sitemap-index.xml`

After deployment, submit `https://coloratlasworld.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
