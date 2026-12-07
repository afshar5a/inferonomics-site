# Inferonomics — Web Experience

**Creator:** [Afshar Sanam](https://github.com/afshar5a)  
**Research initiative:** Afshar Sanam AI Lab

This repository contains the public web experience for Inferonomics, an independent research initiative exploring the economics of AI system architecture. It introduces the research framework, illustrative case study and simulator access for reasoning about cost and viability before scaling.

## Purpose

The site presents decision-support concepts covering:

- Inference cost and unit economics
- Margin sensitivity and break-even thresholds
- Caching, routing and retrieval economics
- Architecture trade-offs at scale

## Related Project

The Python-based economic simulation engine is maintained separately in [inferonomics](https://github.com/afshar5a/inferonomics).

## Tech Stack

React · TypeScript · Vite · Tailwind CSS

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

The repository is configured for GitHub Pages deployment using GitHub Actions and a custom domain. See [GITHUB_PAGES_SETUP.md](GITHUB_PAGES_SETUP.md) for configuration instructions and [MIGRATION_NOTES.md](MIGRATION_NOTES.md) for migration details.

This website forms part of the independent Inferonomics research initiative.
