# Sumit Sharma’s portfolio

[Visit the portfolio](https://sumit98007.github.io/) · [Explore projects](https://sumit98007.github.io/#Projects) · [Get in touch](https://sumit98007.github.io/#Contact)

A portfolio for my systems analysis and web development work in Melbourne. Visitors can explore projects, browse public code samples and open individual case studies through links such as [UniVibe](https://sumit98007.github.io/#project/univibe).

## Run locally

Use Node.js 22.12 or newer in the 22.x series and npm.

```sh
npm ci
npm run dev
```

Run `npm run check` for lint and formatting checks and `npm test` for the portfolio content and link tests. Run `npm run build` to generate the static site in `dist/`. Run `npm run preview` to check that build locally.

## Update the portfolio

- Edit [the profile data](src/profile.js) to change project descriptions, experience and contact details. When a product launches, update its `meta` status and add the public HTTPS address to `liveUrl`. Set `liveLabel` for store listings and `githubUrl` for a public repository. Leave unavailable links blank. Keep each project’s `slug` stable so shared links survive name changes.
- [The interface](src/main.jsx) and [detail views](src/ExploreList.jsx) use React. Project links use URL fragments, so opening them directly works on static hosting.
- [The 3D scene](src/journey.js) loads separately and uses [procedural scenery](src/region.js). Visitors without WebGL see a static alternative.

## Publish

Commit and push source updates to `main`. From a checkout with GitHub write access, run `npm run deploy`. This checks the code, runs tests, builds the site and publishes only `dist/` to the `gh-pages` branch. GitHub Pages serves that branch from its root. Pushing to `main` alone leaves the published version unchanged.
