# Migration Guide

Migrating from `google-maps-review-scraper` to `@galihvsx/gmr-scraper`.

## Why Migrate?

- ✅ Full TypeScript support with type safety
- ✅ Modern async/await patterns
- ✅ Built-in retry logic and rate limiting
- ✅ Caching support
- ✅ Progress callbacks
- ✅ CLI tool included
- ✅ Batch processing
- ✅ Streaming API
- ✅ Better error handling
- ✅ Active maintenance

## Breaking Changes

### 1. Package Name

```diff
- import { scraper } from "google-maps-review-scraper"
+ import { scraper } from "@galihvsx/gmr-scraper"
```

### 2. Sort Type Values

```diff
- sort_type: "relevent"  // Note the typo
+ sort_type: "relevant"  // Fixed spelling
```

### 3. Return Type

The package now returns proper arrays instead of JSON strings or `0`:

```diff
- const reviews = await scraper(url, { clean: true });
- // Returns: JSON string or 0
+ const reviews = await scraper(url, { clean: true });
+ // Returns: ParsedReview[] or any[]
```

### 4. Error Handling

```diff
- // Returns undefined on error
+ // Throws proper Error instances
```

## Migration Steps

### Step 1: Update Dependencies

```bash
npm uninstall google-maps-review-scraper
npm install @galihvsx/gmr-scraper
```

Or with Bun:

```bash
bun remove google-maps-review-scraper
bun add @galihvsx/gmr-scraper
```

### Step 2: Update Imports

```typescript
import { scraper } from "@galihvsx/gmr-scraper";
```

### Step 3: Fix Sort Type Typo

```diff
const reviews = await scraper(url, {
-  sort_type: "relevent",
+  sort_type: "relevant",
});
```

### Step 4: Update Error Handling

```diff
- const reviews = await scraper(url);
- if (!reviews) {
-   console.error("Failed to scrape");
- }

+ try {
+   const reviews = await scraper(url);
+ } catch (error) {
+   console.error("Failed to scrape:", error);
+ }
```

### Step 5: Handle Return Values

```diff
- const reviews = await scraper(url, { clean: true });
- if (reviews === 0) {
-   console.log("No reviews found");
- } else {
-   const parsed = JSON.parse(reviews);
-   console.log(parsed);
- }

+ const reviews = await scraper(url, { clean: true });
+ if (reviews.length === 0) {
+   console.log("No reviews found");
+ } else {
+   console.log(reviews); // Already parsed!
+ }
```

## New Features You Can Use

### 1. Progress Callbacks

```typescript
const reviews = await scraper(url, {
  onProgress: (current, total) => {
    console.log(`Page ${current}/${total}`);
  },
});
```

### 2. Retry Logic

```typescript
const reviews = await scraper(url, {
  retry: {
    maxAttempts: 5,
    initialDelay: 2000,
  },
});
```

### 3. Caching

```typescript
const reviews = await scraper(url, {
  cache: {
    enabled: true,
    ttl: 600000, // 10 minutes
  },
});
```

### 4. Rate Limiting

```typescript
const reviews = await scraper(url, {
  rateLimit: {
    requestsPerSecond: 1,
  },
});
```

### 5. Batch Processing

```typescript
import { batchScraper } from "@galihvsx/gmr-scraper";

const results = await batchScraper([url1, url2, url3], {
  concurrency: 2,
});
```

### 6. Streaming API

```typescript
import { scrapeStream } from "@galihvsx/gmr-scraper";

for await (const review of scrapeStream(url)) {
  console.log(review);
}
```

## Full Example Comparison

### Before (google-maps-review-scraper)

```javascript
import { scraper } from "google-maps-review-scraper";

async function getReviews() {
  const reviews = await scraper(url, {
    sort_type: "relevent",
    pages: 5,
    clean: true,
  });

  if (reviews === 0) {
    console.log("No reviews");
    return;
  }

  const parsed = JSON.parse(reviews);
  console.log(parsed);
}
```

### After (@galihvsx/gmr-scraper)

```typescript
import { scraper } from "@galihvsx/gmr-scraper";

async function getReviews() {
  try {
    const reviews = await scraper(url, {
      sort_type: "relevant",
      pages: 5,
      clean: true,
      retry: { maxAttempts: 3 },
      onProgress: (page, total) => console.log(`Page ${page}/${total}`),
    });

    if (reviews.length === 0) {
      console.log("No reviews");
      return;
    }

    console.log(reviews);
  } catch (error) {
    console.error("Error:", error);
  }
}
```

## Need Help?

- Check the [API Documentation](./API.md)
- See [Examples](../examples/)
- Open an [Issue](https://github.com/galihvsx/gmr-scraper/issues)
