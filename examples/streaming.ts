import { scrapeStream } from "../src/index";

async function main() {
  const url =
    "https://www.google.com/maps/place/RS+Hermina+Badung+Bali/@-8.594453,115.1840695,17z/data=!3m1!4b1!4m6!3m5!1s0x2dd23947ae692a4b:0x74b361782e65f752!8m2!3d-8.594453!4d115.1866444!16s%2Fg%2F11l6lhj7yk";

  console.log("Streaming API example...\n");

  let count = 0;

  for await (const review of scrapeStream(url, {
    sort_type: "newest",
    pages: 3,
    clean: true,
  })) {
    count++;
    console.log(
      `Review ${count}: ${review.author.name} - ${review.review.rating}⭐`
    );

    if (count >= 10) {
      console.log("\n(Showing first 10 reviews only)");
      break;
    }
  }

  console.log(`\nTotal reviews processed: ${count}`);
}

main().catch(console.error);
