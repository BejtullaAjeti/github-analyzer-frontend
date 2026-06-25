# GitHub Analyzer Frontend

Angular dashboard for searching a public GitHub username or `owner/repo` and displaying normalized metadata from the Go backend.

## Requirements

- Node.js 24.15+ (the current Angular CLI requirement)
- npm 11+
- The GitHub Analyzer backend running on port `8080`

This machine has Node 24 installed at `/usr/local/opt/node@24/bin`. If `node --version` still reports an older version, run:

```bash
export PATH="/usr/local/opt/node@24/bin:$PATH"
```

## Run locally

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Configure the API

`public/config.js` supplies the runtime backend URL. It defaults to:

```js
window.GITHUB_ANALYZER_CONFIG = {
  apiUrl: 'http://localhost:8080',
};
```

Change that value to the Railway backend URL when deploying to GitHub Pages. Because this file is loaded at runtime, changing it does not require rebuilding the Angular bundle.

## Commands

```bash
npm start      # development server
npm run build  # production build
npm test       # unit tests
```

## Current baseline

- User and repository search
- Loading, empty, success, and API error states
- Username, registration date, scoped commit count, primary language, language percentages, repository list, recent activity, and last commit date
- Responsive desktop/mobile layout
- Accessible labels, focus states, and semantic tables/lists
