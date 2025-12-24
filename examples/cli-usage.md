# CLI Usage Guide

Complete guide for using the gmr-scraper command-line interface.

## Installation

### Global Installation

```bash
npm install -g @galihvsx/gmr-scraper
```

### Using npx (No Installation)

```bash
npx @galihvsx/gmr-scraper scrape <url>
```

## Commands

### `scrape` - Scrape a single location

Scrape reviews from a Google Maps URL.

**Syntax:**

```bash
gmr-scraper scrape <url> [options]
```

**Options:**

| Option               | Alias | Description                                                 | Default  |
| -------------------- | ----- | ----------------------------------------------------------- | -------- |
| `--sort <type>`      | `-s`  | Sort type (relevant, newest, highest_rating, lowest_rating) | relevant |
| `--pages <number>`   | `-p`  | Number of pages to scrape (or 'max')                        | max      |
| `--query <text>`     | `-q`  | Search query to filter reviews                              | ""       |
| `--lang <code>`      | `-l`  | Language code (e.g., en, id, es)                            | en       |
| `--clean`            | `-c`  | Return parsed objects instead of raw data                   | false    |
| `--output <format>`  | `-o`  | Output format (json, table, csv)                            | json     |
| `--cache`            |       | Enable caching                                              | false    |
| `--retry <attempts>` |       | Max retry attempts                                          | 3        |
| `--timeout <ms>`     |       | Request timeout in milliseconds                             | 30000    |
| `--rate-limit <rps>` |       | Requests per second                                         | 2        |

**Examples:**

Basic usage:

```bash
gmr-scraper scrape "https://www.google.com/maps/place/..."
```

With options:

```bash
gmr-scraper scrape "https://goo.gl/maps/..." \
  --sort newest \
  --pages 5 \
  --clean \
  --output table
```

With retry and caching:

```bash
gmr-scraper scrape "https://www.google.com/maps/place/..." \
  --clean \
  --cache \
  --retry 5 \
  --timeout 60000
```

Filter by language:

```bash
gmr-scraper scrape "https://www.google.com/maps/place/..." \
  --lang id \
  --clean
```

### `batch` - Scrape multiple locations

Scrape reviews from multiple URLs concurrently.

**Syntax:**

```bash
gmr-scraper batch <url1> <url2> <url3> ... [options]
```

**Options:**

| Option                   | Alias | Description                   | Default  |
| ------------------------ | ----- | ----------------------------- | -------- |
| `--sort <type>`          | `-s`  | Sort type                     | relevant |
| `--pages <number>`       | `-p`  | Number of pages to scrape     | max      |
| `--clean`                | `-c`  | Return parsed objects         | false    |
| `--concurrency <number>` |       | Number of concurrent requests | 3        |
| `--analytics`            |       | Include analytics             | false    |

**Examples:**

Basic batch scraping:

```bash
gmr-scraper batch \
  "https://www.google.com/maps/place/..." \
  "https://www.google.com/maps/place/..." \
  "https://www.google.com/maps/place/..."
```

With analytics:

```bash
gmr-scraper batch \
  "https://goo.gl/maps/..." \
  "https://goo.gl/maps/..." \
  --clean \
  --analytics \
  --concurrency 2
```

## Output Formats

### JSON (Default)

```bash
gmr-scraper scrape <url> --clean --output json
```

Output:

```json
[
  {
    "review_id": "...",
    "author": {
      "name": "John Doe"
    },
    "review": {
      "rating": 5,
      "text": "Great place!"
    }
  }
]
```

### Table

```bash
gmr-scraper scrape <url> --clean --output table
```

Output:

```
Author               | Rating   | Date         | Text
------------------------------------------------------------------
John Doe            | ⭐⭐⭐⭐⭐ | 2024-12-20  | Great place!
Jane Smith          | ⭐⭐⭐⭐   | 2024-12-19  | Good service
```

### CSV

```bash
gmr-scraper scrape <url> --clean --output csv
```

Output:

```csv
review_id,author_name,rating,published,text,has_images,has_response
abc123,"John Doe",5,2024-12-20,"Great place!",yes,no
def456,"Jane Smith",4,2024-12-19,"Good service",no,yes
```

## Piping and Redirection

### Save to file

```bash
gmr-scraper scrape <url> --clean > reviews.json
```

### Pipe to jq for filtering

```bash
gmr-scraper scrape <url> --clean | jq '.[] | select(.review.rating >= 4)'
```

### Save CSV

```bash
gmr-scraper scrape <url> --clean --output csv > reviews.csv
```

## Advanced Usage

### Scrape with progress

```bash
gmr-scraper scrape <url> --pages 10 --clean
```

The CLI shows a progress spinner automatically.

### Rate limiting for large scrapes

```bash
gmr-scraper scrape <url> \
  --pages max \
  --rate-limit 1 \
  --retry 5
```

### Batch with error handling

```bash
gmr-scraper batch \
  "https://www.google.com/maps/place/..." \
  "https://invalid-url" \
  "https://www.google.com/maps/place/..." \
  --clean \
  --analytics
```

Errors are included in the output:

```json
[
  {
    "url": "...",
    "reviews": [...],
    "analytics": {...}
  },
  {
    "url": "https://invalid-url",
    "reviews": [],
    "error": "InvalidUrlError: ..."
  }
]
```

## Tips and Tricks

### 1. Use short URLs

```bash
gmr-scraper scrape "https://goo.gl/maps/abc123"
```

### 2. Combine with other tools

```bash
gmr-scraper scrape <url> --clean | \
  jq '[.[] | {author: .author.name, rating: .review.rating}]'
```

### 3. Filter high-rated reviews

```bash
gmr-scraper scrape <url> --clean | \
  jq '[.[] | select(.review.rating >= 4)]'
```

### 4. Count reviews by rating

```bash
gmr-scraper scrape <url> --clean | \
  jq 'group_by(.review.rating) | map({rating: .[0].review.rating, count: length})'
```

### 5. Export for Excel

```bash
gmr-scraper scrape <url> --clean --output csv > reviews.csv
```

Then open `reviews.csv` in Excel or Google Sheets.

## Troubleshooting

### Command not found

Install globally:

```bash
npm install -g @galihvsx/gmr-scraper
```

Or use npx:

```bash
npx @galihvsx/gmr-scraper scrape <url>
```

### Permission denied

On Linux/Mac, you may need to make it executable:

```bash
chmod +x $(which gmr-scraper)
```

### Table output not working

Make sure to use `--clean` flag:

```bash
gmr-scraper scrape <url> --clean --output table
```

## Examples Repository

More examples available at: [examples/](../examples/)

## Need Help?

```bash
gmr-scraper --help
gmr-scraper scrape --help
gmr-scraper batch --help
```
