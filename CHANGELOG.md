# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-24

### Added

- 🎉 Initial release of gmr-scraper
- ✨ Modern TypeScript rewrite with full type safety
- 🚀 Bun runtime optimization with Node.js compatibility
- 🔄 Retry logic with exponential backoff
- 💾 Optional caching layer with TTL
- ⚡ Rate limiting to prevent API blocks
- 📊 Progress callbacks for real-time updates
- 🔧 CLI tool with multiple output formats (JSON, CSV, table)
- 📦 Batch processing for multiple locations
- 🌊 Streaming API for memory-efficient processing
- 📈 Analytics and insights functions
- 🔍 Advanced filtering capabilities
- 🌐 Language support for internationalization
- 🎯 Custom error classes for better debugging
- 📝 Comprehensive documentation and examples
- ✅ Full TypeScript declarations
- 🏗️ Production-ready build configuration

### Features

- Scrape Google Maps reviews with ease
- Support for all sort types (relevant, newest, highest_rating, lowest_rating)
- Pagination with configurable page limits
- Search query filtering
- Clean parsed output or raw data
- Concurrent batch scraping
- Review analytics (average rating, distribution, etc.)
- Filter by rating, text, images, responses
- ESM and CJS module support

### Technical

- Built with TypeScript 5.7
- Uses tsup for bundling
- Supports Bun and Node.js (>=18)
- Zero runtime dependencies (except CLI tools)
- Comprehensive error handling
- Configurable timeouts and retries

[1.0.0]: https://github.com/galihvsx/gmr-scraper/releases/tag/v1.0.0
