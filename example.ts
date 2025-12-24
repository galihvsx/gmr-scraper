import { scraper } from "./src/index";

async function main() {
  const url =
    "https://www.google.com/maps/place/RS+Hermina+Badung+Bali/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752!8m2!3d-8.594453!4d115.1866444!16s%2Fg%2F11l6lhj7yk?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3D";

  console.log("Testing with URL:", url);

  try {
    const reviews = await scraper(url, {
      sort_type: "newest",
      pages: 1,
      clean: true,
      lang: "id", // Try Indonesian
    });

    console.log(`Found ${reviews.length} reviews.`);
    if (reviews.length > 0) {
      console.log("First review:", JSON.stringify(reviews, null, 2));
    } else {
      console.log(
        "No reviews found. This might be due to empty response or parsing error."
      );
    }
  } catch (e) {
    console.error("Error scraping:", e);
  }
}

main();
