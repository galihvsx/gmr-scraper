import { Cache } from "./cache";
import { RateLimiter } from "./rate-limiter";
import { SortEnum, type ScraperOptions, type SortType } from "./types";
import { paginateReviews, validateParams } from "./utils";

export * from "./analytics";
export * from "./batch";
export * from "./errors";
export * from "./filters";
export * from "./stream";
export * from "./types";

export async function scraper(
  url: string,
  options: ScraperOptions = {}
): Promise<any> {
  const {
    sort_type = "relevant" as SortType,
    search_query = "",
    pages = "max",
    clean = false,
    lang = "en",
    retry,
    cache: cacheOptions,
    rateLimit,
    timeout,
    onProgress,
  } = options;

  validateParams(url, sort_type, pages, clean);

  const sort = SortEnum[sort_type];

  const cache = cacheOptions?.enabled ? new Cache(cacheOptions) : undefined;
  const rateLimiter = rateLimit ? new RateLimiter(rateLimit) : undefined;

  const retryOptions = {
    timeout,
    ...retry,
  };

  try {
    return await paginateReviews(
      url,
      sort,
      pages,
      search_query,
      clean,
      lang,
      cache,
      rateLimiter,
      retryOptions,
      onProgress
    );
  } catch (e) {
    console.error("Scraper Error:", e);
    throw e;
  }
}
