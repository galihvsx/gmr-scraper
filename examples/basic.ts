import { scraper } from "../src/index";

async function main() {
  const url =
    "https://www.google.com/maps/place/RS+Hermina+Badung+Bali/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752!8m2!3d-8.594453!4d115.1866444!16s%2Fg%2F11l6lhj7yk";

  console.log("Basic scraping example...\n");

  const reviews = await scraper(url, {
    sort_type: "newest",
    pages: 2,
    clean: true,
    lang: "en",
  });

  console.log(`Found ${reviews.length} reviews`);
  console.log("\nFirst review:");
  console.log(JSON.stringify(reviews[0], null, 2));
}

main().catch(console.error);
