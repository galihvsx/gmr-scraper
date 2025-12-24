import { batchScraper } from "../src/index";

async function main() {
  const urls = [
    "https://www.google.com/maps/place/RS+Hermina+Badung+Bali/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752!8m2!3d-8.594453!4d115.1866444!16s%2Fg%2F11l6lhj7yk",
  ];

  console.log("Batch scraping example...\n");

  const results = await batchScraper(urls, {
    sort_type: "newest",
    pages: 2,
    clean: true,
    concurrency: 2,
    includeAnalytics: true,
    onProgress: (completed, total, url) => {
      console.log(`Progress: ${completed}/${total}`);
      console.log(`Current URL: ${url}\n`);
    },
  });

  console.log("\nResults:");
  for (const result of results) {
    if (result.error) {
      console.log(`❌ ${result.url}: ${result.error.message}`);
    } else {
      console.log(`✅ ${result.url}: ${result.reviews.length} reviews`);
      if (result.analytics) {
        console.log(`   Average rating: ${result.analytics.averageRating}`);
      }
    }
  }
}

main().catch(console.error);
