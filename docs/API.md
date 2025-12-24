# API Documentation

Complete API reference for gmr-scraper.

## Table of Contents

- [Main Functions](#main-functions)
- [Types](#types)
- [Advanced Features](#advanced-features)
- [Error Handling](#error-handling)

## Main Functions

### `scraper(url, options)`

Main function to scrape reviews from a Google Maps URL.

**Parameters:**

- `url` (string): Google Maps place URL
- `options` (ScraperOptions): Configuration options

**Returns:** `Promise<ParsedReview[] | any[]>`

**Example:**

```typescript
import { scraper } from "@galihvsx/gmr-scraper";

const reviews = await scraper(url, {
  sort_type: "newest",
  pages: 5,
  clean: true,
  lang: "en",
});
```

### `batchScraper(urls, options)`

Scrape multiple locations concurrently.

**Parameters:**

- `urls` (string[]): Array of Google Maps URLs
- `options` (BatchOptions): Configuration options

**Returns:** `Promise<BatchResult[]>`

**Example:**

```typescript
import { batchScraper } from "@galihvsx/gmr-scraper";

const results = await batchScraper(urls, {
  concurrency: 3,
  includeAnalytics: true,
});
```

### `scrapeStream(url, options)`

Stream reviews as they're fetched (memory-efficient).

**Parameters:**

- `url` (string): Google Maps place URL
- `options` (ScraperOptions): Configuration options

**Returns:** `AsyncGenerator<ParsedReview | any>`

**Example:**

```typescript
import { scrapeStream } from "@galihvsx/gmr-scraper";

for await (const review of scrapeStream(url, { clean: true })) {
  console.log(review);
}
```

## Types

### `ScraperOptions`

```typescript
interface ScraperOptions {
  sort_type?: "relevant" | "newest" | "highest_rating" | "lowest_rating";
  search_query?: string;
  pages?: number | "max";
  clean?: boolean;
  lang?: string;
  retry?: RetryOptions;
  cache?: CacheOptions;
  rateLimit?: RateLimitOptions;
  timeout?: number;
  onProgress?: (current: number, total: number | "max") => void;
}
```

### `ParsedReview`

```typescript
interface ParsedReview {
  review_id: string;
  time: {
    published: string;
    last_edited: string | null;
  };
  author: {
    name: string;
    profile_url: string;
    url: string;
    id: string;
  };
  review: {
    rating: number;
    text: string | null;
    original_text?: string | null;
    language: string | null;
  };
  images: ReviewImage[] | null;
  source: string;
  response: ReviewResponse | null;
}
```

### `RetryOptions`

```typescript
interface RetryOptions {
  maxAttempts?: number; // Default: 3
  initialDelay?: number; // Default: 1000ms
  maxDelay?: number; // Default: 10000ms
  backoffMultiplier?: number; // Default: 2
  timeout?: number; // Default: 30000ms
  retryCondition?: (error: Error) => boolean;
}
```

### `CacheOptions`

```typescript
interface CacheOptions {
  enabled?: boolean; // Default: false
  ttl?: number; // Default: 300000ms (5 min)
  maxSize?: number; // Default: 100
}
```

### `RateLimitOptions`

```typescript
interface RateLimitOptions {
  requestsPerSecond?: number; // Default: 2
  burstSize?: number; // Default: 5
}
```

## Advanced Features

### Analytics

```typescript
import { calculateAnalytics } from "@galihvsx/gmr-scraper";

const analytics = calculateAnalytics(reviews);
// Returns: ReviewAnalytics
```

### Filtering

```typescript
import { filterReviews } from "@galihvsx/gmr-scraper";

const filtered = filterReviews(reviews, {
  minRating: 4,
  hasText: true,
  keywords: ["great", "excellent"],
});
```

### Search

```typescript
import { searchReviews } from "@galihvsx/gmr-scraper";

const results = searchReviews(reviews, "friendly staff");
```

## Error Handling

The package provides custom error classes:

- `ScraperError`: Base error class
- `InvalidUrlError`: URL validation errors
- `FetchError`: Network/API errors
- `ParseError`: Data parsing errors
- `RateLimitError`: Rate limiting errors
- `TimeoutError`: Request timeout errors

**Example:**

```typescript
import { scraper, InvalidUrlError, FetchError } from "@galihvsx/gmr-scraper";

try {
  const reviews = await scraper(url);
} catch (error) {
  if (error instanceof InvalidUrlError) {
    console.error("Invalid URL provided");
  } else if (error instanceof FetchError) {
    console.error("Network error:", error.statusCode);
  }
}
```

## CLI Usage

See [CLI Usage Guide](../examples/cli-usage.md) for command-line interface documentation.
