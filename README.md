# Google Maps Review Scraper (Bun/TypeScript)

A modern, robust Google Maps reviews scraper built with Bun and TypeScript.
Recreated from [google-maps-review-scraper](https://github.com/YasogaN/google-maps-review-scraper).

## Features

- Scrapes reviews from Google Maps URLs (supports full URLs and short `goo.gl` links).
- Extract Place IDs automatically.
- Handles pagination loop ("max" or specific number of pages).
- Supports sorting (Relevant, Newest, Highest Rating, Lowest Rating).
- Written in TypeScript with full type definitions.
- Uses `listentitiesreviews` endpoint for better stability.

## Installation

```bash
bun install
```

## Usage

```typescript
import { scraper } from "./src/index";

const url = "https://goo.gl/maps/...";

const reviews = await scraper(url, {
  sort_type: "relevant",
  pages: "max", // or number e.g. 5
  clean: true, // returns parsed objects
});

console.log(reviews);
```

## Options

- `sort_type`: `relevant` | `newest` | `highest_rating` | `lowest_rating`
- `search_query`: Filter reviews by text.
- `pages`: Number of pages to scrape (10 reviews per page) or "max".
- `clean`: `true` to return parsed objects, `false` for raw array data.
- `lang`: Language code for the response (e.g., `en`, `id`, `es`). Defaults to `en`. Affects date formats and translation of reviews.

## License

MIT
