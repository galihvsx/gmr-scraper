import { extractPlaceId, resolveUrl } from "./extractors";
import { scraper } from "./index";
import type {
  BatchResult,
  ParsedReview,
  ReviewAnalytics,
  ScraperOptions,
} from "./types";

export interface BatchOptions extends Omit<ScraperOptions, "onProgress"> {
  concurrency?: number;
  onProgress?: (completed: number, total: number, url: string) => void;
  includeAnalytics?: boolean;
}

export async function batchScraper(
  urls: string[],
  options: BatchOptions = {}
): Promise<BatchResult[]> {
  const {
    concurrency = 3,
    onProgress,
    includeAnalytics = false,
    ...scraperOptions
  } = options;

  const results: BatchResult[] = [];
  const queue = [...urls];
  let completed = 0;

  const processBatch = async (url: string): Promise<BatchResult> => {
    try {
      const resolvedUrl = await resolveUrl(url);
      const placeId = extractPlaceId(resolvedUrl);

      const reviews = await scraper(url, scraperOptions);

      const result: BatchResult = {
        url,
        placeId,
        reviews,
      };

      if (includeAnalytics && scraperOptions.clean) {
        result.analytics = calculateAnalytics(reviews as ParsedReview[]);
      }

      completed++;
      if (onProgress) {
        onProgress(completed, urls.length, url);
      }

      return result;
    } catch (error) {
      completed++;
      if (onProgress) {
        onProgress(completed, urls.length, url);
      }

      return {
        url,
        reviews: [],
        error: error instanceof Error ? error : new Error(String(error)),
      };
    }
  };

  const workers: Promise<void>[] = [];
  for (let i = 0; i < concurrency; i++) {
    workers.push(
      (async () => {
        while (queue.length > 0) {
          const url = queue.shift();
          if (url) {
            const result = await processBatch(url);
            results.push(result);
          }
        }
      })()
    );
  }

  await Promise.all(workers);

  return results;
}

function calculateAnalytics(reviews: ParsedReview[]): ReviewAnalytics {
  const totalReviews = reviews.length;
  const ratingDistribution: Record<number, number> = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0,
  };

  let totalRating = 0;
  let reviewsWithText = 0;
  let reviewsWithImages = 0;
  let reviewsWithResponse = 0;

  for (const review of reviews) {
    const rating = review.review.rating;
    totalRating += rating;
    ratingDistribution[rating] = (ratingDistribution[rating] || 0) + 1;

    if (review.review.text) reviewsWithText++;
    if (review.images && review.images.length > 0) reviewsWithImages++;
    if (review.response) reviewsWithResponse++;
  }

  return {
    totalReviews,
    averageRating: totalReviews > 0 ? totalRating / totalReviews : 0,
    ratingDistribution,
    reviewsWithText,
    reviewsWithImages,
    reviewsWithResponse,
  };
}
