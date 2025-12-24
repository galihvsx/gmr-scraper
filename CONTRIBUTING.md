# Contributing to GMR-Scraper

Thank you for your interest in contributing to gmr-scraper! This document provides guidelines for contributing to the project.

## Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for all contributors.

## How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues. When creating a bug report, include:

- Clear and descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Environment details (OS, Node/Bun version, package version)
- Code samples or error messages

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- Clear and descriptive title
- Detailed description of the proposed functionality
- Use cases and examples
- Why this enhancement would be useful

### Pull Requests

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests (`bun test`)
5. Run linting (`bun run lint`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

#### Pull Request Guidelines

- Follow the existing code style
- Write clear, descriptive commit messages
- Include tests for new features
- Update documentation as needed
- Keep PRs focused on a single feature or fix

## Development Setup

```bash
git clone https://github.com/galihvsx/gmr-scraper.git
cd gmr-scraper
bun install
```

## Running Tests

```bash
bun test
bun run test:coverage
```

## Building

```bash
bun run build
```

## Code Style

- Use TypeScript
- Follow existing patterns
- NO comments except JSDoc/TSDoc
- Use meaningful variable names
- Keep functions focused and small

## Commit Messages

- Use present tense ("Add feature" not "Added feature")
- Use imperative mood ("Move cursor to..." not "Moves cursor to...")
- Reference issues and pull requests when relevant

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing! 🎉
