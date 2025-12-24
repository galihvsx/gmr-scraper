import chalk from "chalk";
import { Command } from "commander";
import ora from "ora";
import { batchScraper, scraper } from "../index";
import type { SortType } from "../types";
import { formatCSV, formatJSON, formatTable } from "./formatters";

const program = new Command();

program
  .name("gmr-scraper")
  .description("Modern Google Maps review scraper with TypeScript")
  .version("1.0.0");

program
  .command("scrape")
  .description("Scrape reviews from a Google Maps URL")
  .argument("<url>", "Google Maps place URL")
  .option(
    "-s, --sort <type>",
    "Sort type (relevant, newest, highest_rating, lowest_rating)",
    "relevant"
  )
  .option("-p, --pages <number>", "Number of pages to scrape (or 'max')", "max")
  .option("-q, --query <text>", "Search query to filter reviews", "")
  .option("-l, --lang <code>", "Language code (e.g., en, id, es)", "en")
  .option("-c, --clean", "Return parsed objects instead of raw data", false)
  .option("-o, --output <format>", "Output format (json, table, csv)", "json")
  .option("--cache", "Enable caching", false)
  .option("--retry <attempts>", "Max retry attempts", "3")
  .option("--timeout <ms>", "Request timeout in milliseconds", "30000")
  .option("--rate-limit <rps>", "Requests per second", "2")
  .action(async (url, options) => {
    const spinner = ora("Scraping reviews...").start();

    try {
      const pages = options.pages === "max" ? "max" : parseInt(options.pages);

      const reviews = await scraper(url, {
        sort_type: options.sort as SortType,
        pages,
        search_query: options.query,
        lang: options.lang,
        clean: options.clean,
        cache: {
          enabled: options.cache,
        },
        retry: {
          maxAttempts: parseInt(options.retry),
        },
        timeout: parseInt(options.timeout),
        rateLimit: {
          requestsPerSecond: parseInt(options.rateLimit),
        },
        onProgress: (current, total) => {
          spinner.text = `Scraping page ${current}${
            total !== "max" ? `/${total}` : ""
          }...`;
        },
      });

      spinner.succeed(chalk.green(`Scraped ${reviews.length} reviews`));

      switch (options.output) {
        case "table":
          console.log(formatTable(reviews));
          break;
        case "csv":
          console.log(formatCSV(reviews));
          break;
        case "json":
        default:
          console.log(formatJSON(reviews));
      }
    } catch (error) {
      spinner.fail(chalk.red("Failed to scrape reviews"));
      console.error(
        chalk.red(error instanceof Error ? error.message : String(error))
      );
      process.exit(1);
    }
  });

program
  .command("batch")
  .description("Scrape reviews from multiple URLs")
  .argument("<urls...>", "Google Maps place URLs")
  .option("-s, --sort <type>", "Sort type", "relevant")
  .option("-p, --pages <number>", "Number of pages to scrape", "max")
  .option("-c, --clean", "Return parsed objects", false)
  .option("--concurrency <number>", "Number of concurrent requests", "3")
  .option("--analytics", "Include analytics", false)
  .action(async (urls, options) => {
    const spinner = ora(`Scraping ${urls.length} locations...`).start();

    try {
      const pages = options.pages === "max" ? "max" : parseInt(options.pages);

      const results = await batchScraper(urls, {
        sort_type: options.sort as SortType,
        pages,
        clean: options.clean,
        concurrency: parseInt(options.concurrency),
        includeAnalytics: options.analytics,
        onProgress: (completed, total, url) => {
          spinner.text = `Progress: ${completed}/${total} (${url})`;
        },
      });

      spinner.succeed(
        chalk.green(`Completed scraping ${urls.length} locations`)
      );

      console.log(formatJSON(results));
    } catch (error) {
      spinner.fail(chalk.red("Batch scraping failed"));
      console.error(
        chalk.red(error instanceof Error ? error.message : String(error))
      );
      process.exit(1);
    }
  });

program.parse();
