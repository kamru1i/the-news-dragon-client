<div align="center">

# The News Dragon — Client

**A modern full-stack news portal web application featuring server-side search, filtering, sorting & pagination, Firebase Authentication, 1-click demo access, bookmarks, dark mode, and automated CI/CD.**

[![React 19](https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![Vite 8](https://img.shields.io/badge/Vite-8.4-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![React Router 7](https://img.shields.io/badge/React%20Router-7.18-CA4245?style=flat-square&logo=reactrouter&logoColor=fff)](https://reactrouter.com/)
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=fff)](https://getbootstrap.com/)
[![Firebase 13](https://img.shields.io/badge/Firebase-Auth%20%26%20Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=000)](https://firebase.google.com/)
[![Security Audit](https://img.shields.io/badge/npm%20audit-0%20vulnerabilities-success?style=flat-square)](./package.json)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Firebase%20Hosting-dc3545?style=flat-square)](https://the-news-dragon-fad1b.web.app/)

**[Live App](https://the-news-dragon-fad1b.web.app/)** · **[Live REST API](https://the-news-dragon-server-kamru1i.vercel.app/)** · **[Backend Repository](https://github.com/kamru1i/the-news-dragon-server)**

</div>

---

![The News Dragon — Live Portal Preview](./docs/preview.png)

> **Quick Tour for Clients & Hiring Teams (30 seconds, no sign-up required):**
> 1. Open **[the-news-dragon-fad1b.web.app](https://the-news-dragon-fad1b.web.app/)** and switch categories in the left sidebar (`Breaking News`, `Sports`, `International News`, etc.).
> 2. Try the live **search bar**, **Trending / Today's Pick** filter pills, **Most Viewed / Top Rated / Latest** sorting, and pagination controls.
> 3. Click the **Moon/Sun** toggle in the navbar for zero-flash **Dark / Light Mode**, then **bookmark** any article and open **Saved** (`/bookmarks`) or click the **share** icon to copy the link.
> 4. Click **Read More** on any story → press **Try Demo Reader Account (1-Click)** on `/login` to preview the protected full-article page immediately without creating an account.

---

## Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Key Features](#key-features)
- [Application Routes](#application-routes)
- [Performance & Security Highlights](#performance--security-highlights)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Local Development Setup](#local-development-setup)
- [Environment Variables](#environment-variables)
- [CI/CD & Deployment](#cicd--deployment)
- [Author](#author)

---

## Project Overview

**The News Dragon** is a full-stack news portal test and portfolio application designed to reflect real-world publishing UX and clean production frontend architecture. It pairs a fast, code-split **React 19 + Vite 8** single-page application (this repository) with a dedicated, hardened **Express 5** REST API ([the-news-dragon-server](https://github.com/kamru1i/the-news-dragon-server)).

The project demonstrates:
- End-to-end **client–server integration** with query-driven REST APIs (`search`, `filter`, `sort`, `pagination`, and `trending`).
- **Authentication & route protection** using Firebase Auth (Email/Password, Google, GitHub) plus a frictionless session-scoped demo login for reviewers.
- **Modern UI polish**: responsive multi-column editorial layout, Bootstrap 5.3 Dark/Light theming, loading skeletons, active navigation states, empty/error states, and accessibility labels.
- **Zero-touch deployment pipelines** via GitHub Actions (Firebase Hosting) and Git-linked Vercel serverless hosting.

---

## System Architecture

```mermaid
flowchart LR
    U["Reader / Reviewer Browser"] --> FH["Firebase Hosting CDN\n(the-news-dragon-client)"]
    FH -->|"REST JSON (CORS enabled)"| VA["Vercel Serverless API\n(Express 5 — the-news-dragon-server)"]
    FH -->|"OAuth / Email Auth"| FA["Firebase Authentication"]
    FH --> LS["localStorage / sessionStorage\n(Theme, Bookmarks, Demo Session)"]
    GH1["GitHub: client (main)"] -->|"GitHub Actions CI/CD"| FH
    GH2["GitHub: server (main)"] -->|"Vercel Git Integration"| VA
```

---

## Key Features

| Area | Capabilities | Engineering Highlights |
| :--- | :--- | :--- |
| **Search, Filter, Sort & Pagination** | Live keyword search (`title`, `details`, `author`), `All` / `Trending` / `Today's Pick` filter pills, `Most Viewed` / `Top Rated` / `Latest Published` sorting, 6 articles per page | Debounced input (`280ms`), URL-encoded query parameters, shimmer skeleton cards, smooth scroll-to-top, backward-compatible API response normalization |
| **Dynamic Breaking News Ticker** | Continuous marquee of clickable breaking/trending headlines at the top of the portal | Pulls unique headlines from `GET /news/trending?limit=6`, pause-on-hover, safe CJS/ESM interop for Vite 8 |
| **Bookmarks & Share Actions** | Save/remove articles across sessions, dedicated `/bookmarks` (`Saved`) page with live navbar count badge, 1-click link sharing | Persistent `localStorage` context (`BookmarksProvider`), Web Share / Clipboard API with inline `Copied` badge feedback |
| **Authentication & Demo Access** | Email/Password registration & login, Google & GitHub popup sign-in, real user avatar & display name in navbar, **1-Click Demo Reader** button | Firebase v13 Auth, `PrivateRoute` guard with post-login return path, session-scoped demo account (zero hardcoded credentials), error-safe avatar fallback |
| **Dark / Light Mode** | Instant theme switching across every layout, card, sidebar, and form | Native Bootstrap 5.3 `data-bs-theme`, pre-paint inline `<script>` in `index.html` prevents white flash on reload |
| **Editorial Multi-Column Layout** | Newspaper header & tagline, 3-column feed layout (`LeftNav`, feed, `RightNav` + `Q-Zone`), dedicated article layout with `EditorsInsight` | Active category highlighting via `NavLink`, custom brand SVG favicon, consistent image cropping, graceful `"Editorial Desk"` / `"Unknown date"` fallbacks |
| **Code Splitting & Error Handling** | Fast initial page load and friendly recovery screens on failed requests or missing articles | `React.lazy` + `Suspense` (`PageLoader`), Rolldown chunk splitting, route-level `ErrorPage` boundary, `404` article empty state |

---

## Application Routes

| Route | Layout | Access | Description |
| :--- | :--- | :--- | :--- |
| `/` | `LoginLayout` | Public | Redirects to `/category/0` (All News) |
| `/category/:id` | `Main` | Public | Paginated, searchable, filterable news feed for category `:id` (`0` = All News) |
| `/news/:id` | `NewsLayout` | **Protected** (`PrivateRoute`) | Full article view with metadata bar, ratings, views, save/share actions, and `EditorsInsight` |
| `/bookmarks` | `Main` | Public | User's saved articles stored in `localStorage` with `Clear All` action |
| `/login` | `LoginLayout` | Public | Email/password sign-in + **1-Click Demo Reader** button |
| `/register` | `LoginLayout` | Public | Account creation with display name, validated photo URL, and terms acceptance |
| `/about` | `LoginLayout` | Public | Project summary and tech stack overview |
| `/career` | `LoginLayout` | Public | Demo newsroom careers page |
| `/terms` | `LoginLayout` | Public | Terms and conditions page linked from registration |

---

## Performance & Security Highlights

- **Production Bundle Splitting (`vite build` in `~589ms`, zero warnings):**
  - Entry chunk (`index`): **`34.38 kB`** (`12.94 kB` gzip) — down from `566.33 kB` pre-splitting
  - Firebase SDK chunk (`firebase`): **`115.95 kB`** (`34.19 kB` gzip)
  - Shared libraries chunk (`vendor`): **`416.55 kB`** (`131.74 kB` gzip)
  - Lazy route chunks (`Category`, `News`, `Bookmarks`, `Login`, `Register`, `About`, `Career`, `Terms`): **`0.69 – 4.86 kB`** each
- **Security & Hygiene:**
  - `npm audit`: **`0 vulnerabilities`** across all dependencies (React `19.3.1`, Vite `8.4.6`, Firebase `13.5.1`, React Router `7.18.8`)
  - Open-redirect sanitization on post-login return paths (`startsWith("/") && !startsWith("//")`)
  - Strict `http:` / `https:` validation on registration photo URLs
  - Zero credential or API-key `console.log` statements; `.env.local` and `.firebase/` gitignored

---

## Tech Stack

- **Core:** React 19, Vite 8 (`@vitejs/plugin-react`), Rolldown chunk splitting
- **Routing:** React Router v7 (`createBrowserRouter`, loaders, `React.lazy` + `Suspense`)
- **UI & Styling:** Bootstrap 5.3 (`data-bs-theme`), React-Bootstrap 2, React Icons 5, `react-fast-marquee`, custom `StarRating` component, CSS skeleton shimmer animations
- **Auth & Persistence:** Firebase v13 (`firebase/auth`), `localStorage` (bookmarks & theme), `sessionStorage` (demo preview)
- **Utilities:** Moment.js (safe `YYYY-MM-DD` formatting)
- **Hosting & CI/CD:** Firebase Hosting (`the-news-dragon-fad1b`) + GitHub Actions

---

## Project Structure

```text
the-news-dragon-client/
├── .github/
│   └── workflows/
│       ├── firebase-hosting-merge.yml        # Auto-build & deploy to live on push to main
│       └── firebase-hosting-pull-request.yml # Isolated preview channel deploys for PRs
├── docs/
│   └── preview.png                           # Live site preview screenshot
├── public/
│   └── favicon.svg                           # Custom ND brand favicon
├── src/
│   ├── AuthProviders/
│   │   └── AuthProviders.jsx                 # Firebase Auth + 1-click demo reader context
│   ├── Contexts/
│   │   ├── BookmarksProvider.jsx             # localStorage saved articles context
│   │   └── ThemeProvider.jsx                 # Light / Dark mode context
│   ├── Firebase/
│   │   └── firebase.config.js                # Env-driven Firebase initialization & guard
│   ├── Layouts/
│   │   ├── LoginLayout.jsx                   # Auth & static pages layout
│   │   ├── Main.jsx                          # 3-column news portal layout
│   │   └── NewsLayout.jsx                    # Full article layout
│   ├── Pages/
│   │   ├── Bookmarks/Bookmarks.jsx           # Saved articles feed
│   │   ├── Home/
│   │   │   ├── Category/Category.jsx         # Search, filter, sort & paginated feed
│   │   │   └── NewsCard/NewsCard.jsx         # Article card with badges, save & share
│   │   ├── Login/
│   │   │   ├── Login/Login.jsx               # Email/password + 1-click demo login
│   │   │   └── Register/Register.jsx         # Registration form with URL validation
│   │   ├── News/
│   │   │   ├── News.jsx                      # Protected full article view & actions
│   │   │   └── EditorsInsight/               # Curated insight cards
│   │   └── Shared/                           # Header, NavigationBar, LeftNav, RightNav, QZone,
│   │                                         # Footer, StarRating, About, Career, Terms,
│   │                                         # ErrorPage, PageLoader
│   ├── Routes/
│   │   ├── PrivateRoute.jsx                  # Route guard for protected pages
│   │   └── Routes.jsx                        # Lazy-loaded React Router data router
│   ├── config/
│   │   └── api.js                            # Centralized REST API client helpers
│   ├── index.css                             # Theme-aware styles & skeleton animations
│   └── main.jsx                              # Application root providers
├── .env.example                              # Environment variable template
├── firebase.json                             # SPA rewrite configuration
├── .firebaserc                               # Default Firebase project alias
├── package.json
└── vite.config.js                            # Rolldown manual code-splitting config
```

---

## Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v20.19+ or v22.12+ (recommended: Node.js 22+)
- npm

### Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kamru1i/the-news-dragon-client.git
   cd the-news-dragon-client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env.local` from the template:**
   ```bash
   cp .env.example .env.local
   ```
   Fill in your Firebase Web App credentials (see [Environment Variables](#environment-variables) below).

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build & preview production output:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Environment Variables

| Variable | Description | Example / Default |
| :--- | :--- | :--- |
| `VITE_APIKEY` | Firebase Web App API Key | `your_firebase_api_key` |
| `VITE_AUTHDOMAIN` | Firebase Auth Domain | `your_project_id.firebaseapp.com` |
| `VITE_PROJECTID` | Firebase Project ID | `your_project_id` |
| `VITE_STORAGEBUCKET` | Firebase Storage Bucket | `your_project_id.appspot.com` |
| `VITE_MESSAGINGSENDERID` | Firebase Messaging Sender ID | `your_messaging_sender_id` |
| `VITE_APPID` | Firebase Web App ID | `your_firebase_app_id` |
| `VITE_API_BASE_URL` | Backend REST API base URL | `https://the-news-dragon-server-kamru1i.vercel.app` (or `http://localhost:5000`) |

---

## CI/CD & Deployment

- **Production Deploys:** Every push to `main` triggers [`.github/workflows/firebase-hosting-merge.yml`](./.github/workflows/firebase-hosting-merge.yml), which runs `npm ci`, builds the Vite production bundle with GitHub repository secrets, and deploys `dist/` to **Firebase Hosting** (`the-news-dragon-fad1b`).
- **PR Previews:** Every pull request triggers [`.github/workflows/firebase-hosting-pull-request.yml`](./.github/workflows/firebase-hosting-pull-request.yml) to publish an isolated Firebase preview channel URL for review.

---

## Author

**Kamrul Islam** — Full-Stack Web Developer
- GitHub: [@kamru1i](https://github.com/kamru1i)
- Live App: [the-news-dragon-fad1b.web.app](https://the-news-dragon-fad1b.web.app/)
- Companion API Repo: [the-news-dragon-server](https://github.com/kamru1i/the-news-dragon-server)
