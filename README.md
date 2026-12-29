# The News Dragon — Client

**The News Dragon** is a portfolio-ready full-stack news portal test and practice web application built with **React 19**, **Vite 8**, **React Router v7**, **React-Bootstrap**, and **Firebase Authentication**. It showcases category-based news browsing, server-side search/filtering/sorting/pagination, saved bookmarks, dark mode, protected routes, 1-click demo reader access, and automated CI/CD deployment consuming its companion backend ([the-news-dragon-server](https://github.com/kamru1i/the-news-dragon-server)).

![The News Dragon Preview](./docs/preview.png)

---

## Live Links & Repositories

- **Live Client Site (Firebase Hosting):** https://the-news-dragon-fad1b.web.app/
- **Live API Server (Vercel):** https://the-news-dragon-server-kamru1i.vercel.app/
- **Server Repository:** https://github.com/kamru1i/the-news-dragon-server

---

## Key Features

- **Server-Side Search, Filter, Sort & Pagination:**
  - Live debounced search across headlines, article details, and author names.
  - Filter pills (`All`, `Trending`, `Today's Pick`) and sorting (`Default`, `Most Viewed`, `Top Rated`, `Latest Published`).
  - Paginated results (`6` per page) backed directly by the Express 5 REST API with shimmer skeleton loading states.
- **Dynamic Breaking News Ticker:** Header marquee pulls live trending headlines from `GET /news/trending` and links directly to each article.
- **Bookmarks & Share Actions:** Save/remove articles to a persistent `Saved Articles` feed (`/bookmarks`) backed by `localStorage` with a live badge counter in the navbar, plus 1-click share link copying with inline `"Copied"` feedback.
- **Dark / Light Mode:** Native Bootstrap `5.3` theme switching (`data-bs-theme`) with pre-paint persistence so there is zero flash on reload.
- **Firebase Auth & 1-Click Demo Reader Login:**
  - Email/Password registration (with validated `http://`/`https://` photo URL, display name, and terms acceptance), Google & GitHub popup sign-in, and real user avatar/name display in the navbar.
  - **Try Demo Reader Account (1-Click)** button on `/login` for instant portfolio/client preview of protected full-article pages (`/news/:id`) without needing to register.
  - Safe post-login redirect back to the requested article and `PrivateRoute` protection.
- **Active Category Navigation & Responsive UI:** Highlighted active category pills (`NavLink`), custom brand SVG favicon, consistent card image ratios, custom `ErrorPage` boundary, and graceful fallbacks for missing author/date metadata.
- **Route-Level Code Splitting & Bundle Optimization:** `React.lazy` + `Suspense` route loading with Rolldown chunk splitting (`firebase`, `vendor`, and route chunks).

---

## Tech Stack

- **Frontend Framework & Bundler:** React 19, Vite 8 (`@vitejs/plugin-react`, Rolldown code splitting)
- **Routing:** React Router v7 (`react-router-dom`)
- **UI & Components:** Bootstrap 5.3 (Light/Dark themes), React-Bootstrap 2, React Icons 5, `react-fast-marquee`, custom `StarRating` component
- **Authentication:** Firebase v13 (`firebase/auth`) + session-scoped Demo Reader preview
- **Date Formatting:** Moment.js
- **Hosting & CI/CD:** Firebase Hosting (`the-news-dragon-fad1b`) with GitHub Actions automatic deployment on push to `main` and preview deployments on pull requests

---

## Project Structure

```text
the-news-dragon-client/
├── .github/
│   └── workflows/
│       ├── firebase-hosting-merge.yml        # Auto-deploy live channel on push to main
│       └── firebase-hosting-pull-request.yml # Preview channel deployment on PRs
├── public/
│   └── favicon.svg                           # Custom brand favicon
├── src/
│   ├── AuthProviders/
│   │   └── AuthProviders.jsx                 # Firebase Auth + 1-click demo reader context
│   ├── Contexts/
│   │   ├── BookmarksProvider.jsx             # localStorage saved articles context
│   │   └── ThemeProvider.jsx                 # Light / Dark mode context
│   ├── Firebase/
│   │   └── firebase.config.js                # Environment-driven Firebase initialization
│   ├── Layouts/
│   │   ├── LoginLayout.jsx                   # Layout for login, register, about, career, terms
│   │   ├── Main.jsx                          # 3-column news portal layout
│   │   └── NewsLayout.jsx                    # Article detail layout
│   ├── Pages/
│   │   ├── Bookmarks/Bookmarks.jsx           # Saved articles feed
│   │   ├── Home/
│   │   │   ├── Category/Category.jsx         # Searchable, filterable, paginated feed
│   │   │   └── NewsCard/NewsCard.jsx         # Card with bookmark, share & badges
│   │   ├── Login/
│   │   │   ├── Login/Login.jsx               # Email/password + 1-click Demo login
│   │   │   └── Register/Register.jsx         # Registration form with terms acceptance
│   │   ├── News/
│   │   │   ├── News.jsx                      # Protected full article view with actions
│   │   │   └── EditorsInsight/               # Curated insight cards
│   │   └── Shared/                           # Header, NavigationBar, LeftNav, RightNav, QZone, Footer, StarRating, About, Career, Terms, ErrorPage, PageLoader
│   ├── Routes/
│   │   ├── PrivateRoute.jsx                  # Route guard for authenticated pages
│   │   └── Routes.jsx                        # Lazy-loaded React Router data router
│   ├── config/
│   │   └── api.js                            # Centralized REST API helpers
│   ├── index.css                             # Theme-aware styles & skeleton animations
│   └── main.jsx                              # Application entry point
├── .env.example                              # Environment variable template
├── firebase.json                             # Firebase Hosting SPA rewrite config
├── .firebaserc                               # Default Firebase project mapping
├── package.json
└── vite.config.js
```

---

## Local Development Setup

### Prerequisites
- [Node.js](https://nodejs.org/) v20.19+ or v22.12+ (recommended: Node.js 22+)
- npm

### Installation & Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/kamru1i/the-news-dragon-client.git
   cd the-news-dragon-client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your Firebase Web App credentials and API base URL:
   ```env
   VITE_APIKEY=your_firebase_api_key
   VITE_AUTHDOMAIN=your_project_id.firebaseapp.com
   VITE_PROJECTID=your_project_id
   VITE_STORAGEBUCKET=your_project_id.appspot.com
   VITE_MESSAGINGSENDERID=your_messaging_sender_id
   VITE_APPID=your_firebase_app_id
   VITE_API_BASE_URL=https://the-news-dragon-server-kamru1i.vercel.app
   ```
   > To run against a local server instance, set `VITE_API_BASE_URL=http://localhost:5000`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build and preview for production:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deployment & CI/CD

This project is deployed to **Firebase Hosting** (`the-news-dragon-fad1b`) with automated CI/CD via **GitHub Actions**:

- Every push to `main` triggers `.github/workflows/firebase-hosting-merge.yml`, which installs dependencies (`npm ci`), builds the Vite bundle with repository secrets (`VITE_*`), and deploys `dist/` to https://the-news-dragon-fad1b.web.app/.
- Every pull request triggers `.github/workflows/firebase-hosting-pull-request.yml` to generate an isolated Firebase Hosting preview URL.
