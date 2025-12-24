import { calculateAnalytics, filterReviews, scraper } from "../src/index";

async function main() {
  const url =
    "https://www.google.com/maps/place/RS+Hermina+Badung+Bali/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752!8m2!3d-8.594453!4d115.1866444!16s%2Fg%2F11l6lhj7yk";

  console.log("Advanced features example...\n");

  const reviews = await scraper(url, {
    sort_type: "newest",
    pages: 3,
    clean: true,
    lang: "en",
    cache: {
      enabled: true,
      ttl: 300000,
    },
    retry: {
      maxAttempts: 3,
      initialDelay: 1000,
    },
    rateLimit: {
      requestsPerSecond: 2,
    },
    onProgress: (current, total) => {
      console.log(
        `Progress: Page ${current}${total !== "max" ? `/${total}` : ""}`
      );
    },
  });

  console.log(`\nTotal reviews: ${reviews.length}`);

  const analytics = calculateAnalytics(reviews);
  console.log("\nAnalytics:");
  console.log(JSON.stringify(analytics, null, 2));

  const highRatedReviews = filterReviews(reviews, {
    minRating: 4,
    hasText: true,
  });

  console.log(`\nHigh-rated reviews with text: ${highRatedReviews.length}`);
}

main().catch(console.error);
