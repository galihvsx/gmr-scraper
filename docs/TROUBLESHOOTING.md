# Troubleshooting Guide

Common issues and solutions for gmr-scraper.

## Table of Contents

- [Installation Issues](#installation-issues)
- [Scraping Issues](#scraping-issues)
- [Performance Issues](#performance-issues)
- [Error Messages](#error-messages)

## Installation Issues

### Module not found

**Problem:** `Cannot find module '@galihvsx/gmr-scraper'`

**Solution:**

```bash
bun install @galihvsx/gmr-scraper
```

### TypeScript errors

**Problem:** TypeScript can't find type definitions

**Solution:** Ensure you have TypeScript installed:

```bash
bun add -d typescript
```

## Scraping Issues

### No reviews returned

**Problem:** Scraper returns empty array

**Possible causes:**

1. Invalid URL format
2. Place has no reviews
3. Network issues
4. Rate limiting

**Solutions:**

1. Verify URL format:

```typescript
const url = "https://www.google.com/maps/place/...";
```

2. Check if place has reviews manually

3. Enable retry logic:

```typescript
const reviews = await scraper(url, {
  retry: {
    maxAttempts: 5,
    initialDelay: 2000,
  },
});
```

4. Reduce request rate:

```typescript
const reviews = await scraper(url, {
  rateLimit: {
    requestsPerSecond: 1,
  },
});
```

### Invalid URL error

**Problem:** `InvalidUrlError: Could not extract Place ID`

**Solution:** Ensure you're using the full Google Maps URL:

✅ Correct:

```
https://www.google.com/maps/place/Name/@lat,lng,17z/data=!3m1!4b1!4m6!3m5!1s0x...:0x...
```

❌ Incorrect:

```
https://maps.google.com/
https://www.google.com/maps
```

### Shortened URLs (goo.gl)

**Problem:** Short URLs not working

**Solution:** The scraper automatically resolves short URLs, but ensure network access:

```typescript
const reviews = await scraper("https://goo.gl/maps/...", {
  timeout: 60000, // Increase timeout for URL resolution
});
```

## Performance Issues

### Slow scraping

**Problem:** Scraping takes too long

**Solutions:**

1. Reduce pages:

```typescript
const reviews = await scraper(url, {
  pages: 5, // Instead of "max"
});
```

2. Use streaming for large datasets:

```typescript
for await (const review of scrapeStream(url, { pages: 10 })) {
  // Process immediately
}
```

3. Enable caching:

```typescript
const reviews = await scraper(url, {
  cache: {
    enabled: true,
    ttl: 600000,
  },
});
```

### Memory issues

**Problem:** High memory usage

**Solution:** Use streaming API:

```typescript
import { scrapeStream } from "@galihvsx/gmr-scraper";

for await (const review of scrapeStream(url)) {
  // Process one at a time
  await processReview(review);
}
```

## Error Messages

### FetchError: Failed to fetch reviews

**Possible causes:**

- Network connectivity issues
- Google API changes
- Rate limiting

**Solutions:**

1. Check internet connection
2. Enable retry logic:

```typescript
const reviews = await scraper(url, {
  retry: {
    maxAttempts: 5,
    initialDelay: 2000,
    maxDelay: 10000,
  },
});
```

3. Add timeout:

```typescript
const reviews = await scraper(url, {
  timeout: 60000,
});
```

### TimeoutError: Request timeout

**Problem:** Requests timing out

**Solution:** Increase timeout:

```typescript
const reviews = await scraper(url, {
  timeout: 60000, // 60 seconds
  retry: {
    maxAttempts: 3,
  },
});
```

### RateLimitError: Rate limit exceeded

**Problem:** Too many requests

**Solution:** Implement rate limiting:

```typescript
const reviews = await scraper(url, {
  rateLimit: {
    requestsPerSecond: 1,
    burstSize: 3,
  },
});
```

### ParseError: Failed to parse API response

**Problem:** Unexpected API response format

**Possible causes:**

- Google Maps API changes
- Corrupted response

**Solutions:**

1. Update to latest version:

```bash
bun update @galihvsx/gmr-scraper
```

2. Report the issue with details:
   - URL being scraped
   - Error message
   - Package version

## CLI Issues

### Command not found: gmr-scraper

**Problem:** CLI tool not in PATH

**Solution:**

1. Install globally:

```bash
npm install -g @galihvsx/gmr-scraper
```

2. Or use npx:

```bash
npx @galihvsx/gmr-scraper scrape <url>
```

### CLI output formatting issues

**Problem:** Table/CSV output looks wrong

**Solution:** Use `--clean` flag:

```bash
gmr-scraper scrape <url> --clean --output table
```

## Debugging Tips

### Enable verbose logging

```typescript
const reviews = await scraper(url, {
  onProgress: (current, total) => {
    console.log(`Scraping page ${current}/${total}`);
  },
});
```

### Catch and log errors

```typescript
try {
  const reviews = await scraper(url);
} catch (error) {
  if (error instanceof InvalidUrlError) {
    console.error("URL Error:", error.message);
  } else if (error instanceof FetchError) {
    console.error("Network Error:", error.statusCode, error.response);
  } else {
    console.error("Unknown Error:", error);
  }
}
```

### Test with small dataset first

```typescript
const reviews = await scraper(url, {
  pages: 1, // Start small
  clean: true,
});

console.log("Sample review:", reviews[0]);
```

## Still Having Issues?

1. Check [API Documentation](./API.md)
2. Review [Examples](../examples/)
3. Search [existing issues](https://github.com/galihvsx/gmr-scraper/issues)
4. Open a [new issue](https://github.com/galihvsx/gmr-scraper/issues/new) with:
   - Error message
   - Code sample
   - Package version
   - Environment details
