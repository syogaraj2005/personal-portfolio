# Yogaraj S — Full-Stack Personal Portfolio

A real-world full-stack editorial personal portfolio engineered for **Yogaraj S** (Tirupur, Tamil Nadu, India), combining an interactive crumpled graph-paper monochrome/editorial aesthetic in **Angular 22** with a persistent **Node.js + Express REST API** backend, smooth **GSAP ScrollTrigger** motion choreography, and interactive project showcase experiences.

---

## Tech Stack

| Layer | Technologies & Libraries |
|---|---|
| **Frontend Framework** | Angular `^22.1.0` (Standalone Components, Signals, Computed, `provideHttpClient(withFetch())`, Router with `withViewTransitions` & `withInMemoryScrolling`) |
| **Language & Reactive** | TypeScript `~6.0.2`, RxJS `~7.8.0`, Angular Forms (`FormsModule`) |
| **Animations & 3D** | GSAP `^3.15.1` (`gsap` + `ScrollTrigger`), CSS3 Keyframe Motion (animated graph grid, eye blink, marquee ticker, 3D hexagonal CSS perspective prism), Three.js `^0.187.0` (`@types/three`) |
| **Typography** | Archivo Black, Poppins, Space Grotesk, Plus Jakarta Sans, Caveat, Shadows Into Light |
| **Backend Runtime & API** | Node.js, Express `^4.21.2`, CORS `^2.8.5`, `dotenv ^16.4.7` |
| **Persistence & Security** | Atomic JSON file storage (`backend/storage/stats.json` & `backend/storage/messages.json`), server-side input validation, in-memory IP rate limiting, production SPA static fallback |
| **Build & Testing Tooling** | Angular CLI `^22.1.6` (`@angular/build:application`), Vitest `^4.0.8`, JSDOM `^28.0.0`, Prettier `^3.8.1`, Angular Dev Proxy (`proxy.conf.json`) |

---

## Core Portfolio Sections & Features

1. **Home Hero (`/` — [hero.component.html](frontend/src/app/components/hero/hero.component.html))**
   - Animated crumpled graph-paper canvas with dark hairline boxes, subtle crease & grain layers, and standard `PORTFOLIO OF YOGARAJ S` header.
   - Editorial `portf` + blinking monochrome portrait (`yogaraj-head-ink.png`) + `lio` composition with curved arrow pointing to Yogaraj's transparent black-ink handwritten signature (`yogaraj-signature.png`).
   - Bottom 3 interactive geometric section symbols (`About`, `Work`, `Contact`) and top-right 3-line slide-out navigation drawer (`Home`, `About`, `Projects`, `Contact`, plus `View Resume`).

2. **About Section (`#about-page-1` — [about-layout.component.html](frontend/src/app/components/about-section/about-layout.component.html))**
   - Continuous scrolling `ABOUT` ticker ribbon at the top and torn paper seam at the bottom.
   - 3-column layout: portrait in crimson selection handles frame, `HELLO` bio & `B.E. Computer Science and Engineering` education, and **24 glossy skill squircles** (`Java`, `JavaScript`, `Python`, `HTML5`, `CSS3`, `React`, `Tailwind CSS`, `Spring Boot`, `REST API`, `Flask`, `MySQL`, `MongoDB`, `Redis`, `Firebase`, `Postman`, `Google Cloud`, `Streamlit`, `Cohere AI`, `OpenCV`, `OOPs`, `Git`, `GitHub`, `VS Code`, `Docker`) + 4 Experience highlights.

3. **The Studio & Handwritten Certifications (`#studio-section`)**
   - Dark upper halftone band featuring continuous SVG curved marquee behind suit portrait (`yogaraj-about-suit-red.png`) and torn paper horizon.
   - Open graph-paper showcase with black-pen handwritten **Certifications** (`Java Full Stack Development — 2024`, `SQL & Relational Databases — 2025`, `Prompt Engineering — 2026`), custom black pen SVG, and `THE STUDIO` anchor button.

4. **Projects Collage & 3D Detail Pages (`#studio-projects-band` & `/projects/:id`)**
   - Scrolling `PROJECTS` ribbon + 6 staggered tilted Polaroid cards:
     - **01 — TECHMART** (`Go`, `WebAssembly`, `Groq API`, `Llama 3`) — Live: https://techmart.fly.dev/
     - **02 — BookMind** (`Java`, `Spring Boot`, `MySQL`) — Live: https://bookshare-app.onrender.com/
     - **03 — TN RideX Pro** (`Java`, `MySQL`, `REST APIs`) — Live: https://ridex-tn-pro.onrender.com/profile
     - **04 — AI Interview Bot** (`Python`, `Flask`, `Streamlit`, `Cohere AI`) — Source: https://github.com/syogaraj2005/Interview-AI-bot/blob/main/project.py
     - **05 — Vehicle Rental System** (`Java`, `OOPs`, `MySQL`, `JDBC`) — Source: https://github.com/syogaraj2005/vehicle-rental-management/blob/main/vehicle.java
     - **06 — AI Career Copilot** (`React`, `Angular`, `Python`, `Cohere AI`) — Live: https://career-copilot-9ihc.onrender.com/
   - Clicking any card opens [project-detail.component.html](frontend/src/app/pages/project-detail/project-detail.component.html) featuring project copy, tech chips, live website & GitHub links, a continuous 3D revolving hexagonal prism showcase, and backend-persisted **Views** + interactive **Appreciate** counter.

5. **Contact Page & Pitch-Black Real-World Footer (`#contact-footer`)**
   - Scrolling `CONTACT` ticker + upper graph-paper stage displaying transparent illustrated `THANKYOU` artwork (`thankyou-illustrated.png`).
   - Full lower-half pitch-black (`#0a0a0a`) multi-column footer (`YOGARAJ S`, `NAVIGATION`, `PROJECTS`, `DIRECT CONTACTS`), `View Resume` trigger, bottom-left circular Back-to-Home arrow, centered copyright, and interactive Privacy / Terms / Cookie policy modals.

---

## Backend REST API (`backend/`)

- `GET /health` & `GET /api/health` — Server status, project/skill counts, total visits, and message count
- `GET /api/portfolio` — Unified hydration payload (`profile`, `skills`, `experiences`, `certifications`, `projects`, `stats`)
- `GET /api/profile` — Profile details
- `GET /api/skills` — Skills list
- `GET /api/projects` & `GET /api/projects/:id` — Showcase projects with persistent view/like metrics
- `POST /api/projects/:id/interact` — Records project `{ "action": "view" | "like" }`
- `POST /api/stats/visit` — Increments portfolio visit counter
- `POST /api/contact` — Validates, rate-limits, persists contact inquiries to `backend/storage/messages.json`, and returns a reference ID (`MSG-...`)
- `GET /api/contact/summary` — Public inquiry count & latest timestamp

---

## Project Structure

```text
personal portfolio/
├── package.json                  # Root scripts (start, build, backend, serve:prod)
├── README.md
├── backend/
│   ├── server.js                 # Express app + static Angular SPA serving
│   ├── routes/api.js             # REST route definitions
│   ├── controllers/profileController.js
│   ├── data/portfolioStore.js    # Canonical data & atomic JSON persistence
│   └── storage/                  # Runtime JSON persistence (stats.json, messages.json)
└── frontend/
    ├── angular.json              # Build config & dev proxy wiring
    ├── proxy.conf.json           # Proxies /api & /health -> http://localhost:5000
    ├── public/assets/            # Portraits, transparent signature, THANKYOU art, project photos
    └── src/app/
        ├── app.config.ts         # HttpClient (withFetch) & Router (withViewTransitions)
        ├── data/projects-data.ts
        ├── services/portfolio.service.ts
        ├── pages/                # HomeComponent, ProjectDetailComponent
        └── components/           # HeroComponent, AboutLayoutComponent, ResumeModalComponent
```

---

## How to Run

### Option 1: Single-Command Full-Stack Production Server (Recommended)
Builds the Angular frontend and starts Express serving both the `/api/*` endpoints and the SPA bundle on port `5000`:
```bash
npm run serve:prod
```
Open **[http://localhost:5000](http://localhost:5000)** in your browser.

### Option 2: Development Mode (Hot Reload)
Run backend and frontend in two separate terminals:
```bash
# Terminal 1 — Express Backend API (:5000)
npm run backend:dev

# Terminal 2 — Angular Dev Server (:4200 with /api proxy -> :5000)
npm run dev
```
Open **[http://localhost:4200](http://localhost:4200)** in your browser.
