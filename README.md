# jiehu1996.github.io

Personal academic website of **Jie Hu**, PhD student at InSAI Lab, Hunan University.

Live at **https://jiehu1996.github.io/**

## What's inside

A static site built with [Astro](https://astro.build), covering:

- **Home** — bio, education and experience timeline, spotlights, selected publications
- **Publications** — full list, grouped by first-author and co-authored work
- **Blog** — notes on deep learning, computer vision, LLMs, and paper reading
- **Academic** — reviewing and organizing service

Available in English, Chinese, and German.

## Tech

Astro 7 · TypeScript · no client-side framework. Markdown content collections with schema validation.

Content lives in `src/content/`; structured data (papers, education, service) in
`src/data/`; interface strings in `src/i18n/ui.ts`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output to dist/
npm run preview  # preview the build
npm run check    # type check
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages.

## License

Site content and design © Jie Hu. Please ask before reusing substantial portions.
