# GigBridge

GigBridge is a frontend prototype for a freelance marketplace connecting clients with local creative talent. It includes a React (Vite) app for the main product flow and a standalone vanilla HTML/CSS/JS browse page deliverable.

> **Demo note:** This is a frontend prototype. Data is stored in the browser (IndexedDB/local browser storage) and demo accounts are saved locally in the browser only. **Not secure for real users or production authentication.**

## What's in this repo

- **React + Vite app** (`src/`) — main GigBridge prototype (landing/login, client & freelancer flows).
- **Standalone Browse page** (`browse/`) — vanilla **HTML, CSS, and JavaScript** only (no React). Implements the requested browse experience:
  - Category listing
  - Search (name/skill/service)
  - Filters: specialty, location, budget
  - Sorting
  - Freelancer cards

## Tech stack

- **Main app:** React 19, React Router, Vite, plain CSS
- **Browse deliverable:** Vanilla HTML + CSS + JS (`browse/index.html`, `browse/styles.css`, `browse/app.js`)
- **Storage (demo):** Browser IndexedDB/local browser storage
- **Linting:** oxlint

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended, v18+)
- npm (comes with Node.js)
- Git

## Clone the repository

```bash
git clone https://github.com/Ephraim-cy/gigbridge.git
cd gigbridge
```

## Run the React app locally

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production (React app)

```bash
npm run build
```

The production build is generated in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

## Run the standalone Browse page (vanilla)

The standalone browse page does **not** require npm or a build step.

### Option 1: Open directly
- Open `browse/index.html` in your browser.

### Option 2: Serve locally (recommended)
From the repo root, run any static server. Examples:

```bash
# Using VS Code Live Server: right-click browse/index.html -> "Open with Live Server"
```

```bash
# Using Node (if installed)
npx serve browse
```

Then open the local URL shown by the server.

## Available scripts (React app)

| Command | Description |
|---|---|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Create production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run oxlint |

## Project structure

```text
gigbridge/
├── browse/                 # Standalone vanilla browse page (HTML/CSS/JS)
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── public/                 # Static public assets
├── src/                    # React app source
│   ├── components/         # Shared UI components
│   ├── data/               # Seed/demo data
│   ├── layouts/            # App layouts
│   ├── pages/              # Route pages (public/client/freelancer)
│   ├── routes/             # React Router config
│   ├── services/           # Demo auth/data services (browser storage)
│   └── styles/             # Global styles/tokens
├── index.html              # Vite app entry HTML
├── package.json
├── vercel.json             # SPA rewrite for Vercel
└── vite.config.js
```

## Routes (React app)

- `/` — landing page
- `/login` — login/signup (demo)
- `/client/home` — client overview
- `/client/browse` — client browse page
- `/client/freelancer/:id` — freelancer profile
- `/client/booking/:id` — booking request
- `/client/requests` — client requests
- `/client/requests/:id` — client request details
- `/client/settings` — client settings
- `/freelancer/projects` — freelancer projects
- `/freelancer/projects/:id` — freelancer request details
- `/freelancer/profile` — freelancer profile
- `/freelancer/notifications` — notifications
- `/freelancer/settings` — freelancer settings

## Deploy

### Vercel (recommended for the React app)

This repo includes `vercel.json` with an SPA rewrite rule (`/(.*) -> /index.html`), which is required for React Router routes to work on refresh.

1. Push the repository to GitHub.
2. In Vercel, **Import Project** and select the `gigbridge` repo.
3. Use these settings (Vercel usually auto-detects them):
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

### Netlify (React app)

1. Import the GitHub repo in Netlify.
2. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Add an SPA redirect rule so client-side routes work:
   - Create a `_redirects` file in `public/` with:
     ```
     /* /index.html 200
     ```

### GitHub Pages (React app)

Vite apps can be deployed to GitHub Pages, but you must configure the correct base path if deploying to a project subpath. For the simplest setup, prefer Vercel/Netlify.

### Deploy the standalone browse page

The `browse/` folder is static and can be deployed anywhere that serves static files:
- Netlify Drop / static site
- GitHub Pages (serve the `browse/` folder)
- Any static hosting (S3, Nginx, Apache, etc.)

If you deploy only the `browse/` folder, set the publish/root directory to `browse`.

## Contributing / branch workflow

Active and historical feature branches include:
- `feature/landing-login`
- `feature/client-browse-booking`
- `feature/client-requests`
- `feature/freelancer-pages`
- `feature/browse-vanilla` (standalone vanilla browse deliverable)

Recommended workflow:
1. Create a feature branch from `main`.
2. Make focused changes.
3. Run `npm run lint` and `npm run build` (for React app changes).
4. Open a pull request.

## Troubleshooting

- **`npm install` fails:** confirm Node.js/npm are installed and up to date (`node -v`, `npm -v`).
- **Port already in use:** run `npm run dev -- --port 5174` (or another port).
- **Routes 404 on refresh after deploy:** ensure SPA rewrites/redirects are configured (Vercel uses `vercel.json`; Netlify needs a `_redirects` rule).
- **Demo data looks missing:** data is stored per browser; clearing site data or using a different browser/device resets demo data.

## License

No license file is currently included in this repository. Add a `LICENSE` file if you plan to distribute or open-source the project.
