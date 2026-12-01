# Frontend — Yogaraj S Personal Portfolio (Angular 22)

Single-page portfolio frontend built with **Angular 22.1** (Standalone Components, Signals, Router View Transitions, and `HttpClient`), animated with **GSAP 3.15 + ScrollTrigger**, and backed by the Express REST API in `../backend`.

## Frontend Tech Stack

- **Core:** Angular `^22.1.0`, TypeScript `~6.0.2`, RxJS `~7.8.0`
- **HTTP & State:** `provideHttpClient(withFetch())`, Angular Signals & Computed state in `PortfolioService`, `FormsModule`
- **Routing:** `provideRouter` with `withInMemoryScrolling` & `withViewTransitions` (`/`, `/about/*`, `/projects/:id`)
- **Animations & Visuals:**
  - **GSAP (`^3.15.1`) + ScrollTrigger:** Staggered scroll choreography across About, Studio, Certifications ink/pen reveal, Polaroid cards, and Contact sections
  - **CSS3 / SCSS:** Animated crumpled graph-paper grid (`heroGridDrift` / `paperGridDrift`), 3D rotating hexagonal prism project showcase, marquee tickers, blinking SVG portrait eyelids
  - **Three.js (`^0.187.0`)**: Available for interactive 3D visuals
- **Typography:** Archivo Black, Poppins, Space Grotesk, Plus Jakarta Sans, Caveat, Shadows Into Light
- **Tooling:** Angular CLI `^22.1.6`, Vitest `^4.0.8`, JSDOM `^28.0.0`, Prettier `^3.8.1`

## Development Setup

From `frontend/`:

```bash
# Start Angular dev server (proxies /api & /health to http://localhost:5000 via proxy.conf.json)
npm start

# Production build -> dist/frontend/browser
npm run build

# Run unit tests (Vitest)
npm test
```

> Make sure the backend API is also running (`npm run backend:dev` from the repository root) when testing live contact submissions and project view/appreciate counters on `http://localhost:4200`.
