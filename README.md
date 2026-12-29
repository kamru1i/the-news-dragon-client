# The News Dragon — Client

**The News Dragon** is a news portal test and practice web application built with **React**, **Vite**, **React Router**, **React-Bootstrap**, and **Firebase Authentication**. It was created to practice modern single-page application (SPA) routing, category-based content filtering, protected routes, Firebase user authentication, and REST API integration with its companion backend ([the-news-dragon-server](https://github.com/kamru1i/the-news-dragon-server)).

---

## Live Links & Repositories

- **Live Client Site (Firebase Hosting):** https://the-news-dragon-fad1b.web.app/
- **Live API Server (Vercel):** https://the-news-dragon-server-kamru1i.vercel.app/
- **Server Repository:** https://github.com/kamru1i/the-news-dragon-server

---

## Key Features

- **Category-Based News Browsing:** Dynamically loads news categories (`All News`, `Breaking News`, `Regular News`, `International News`, `Sports`, `Entertainment`, `Culture`, `Arts`) from the backend API and filters articles cleanly via `/category/:id`.
- **Newspaper-Style Multi-Column Layout:**
  - **Header:** Brand logo, tagline, live formatted date (`Moment.js`), and a scrolling "Latest" breaking-news ticker (`react-fast-marquee`).
  - **Three-Column Home Layout (`Main`):** Category sidebar (`LeftNav`), main news feed (`NewsCard`), and right sidebar (`RightNav` with social links and `Q-Zone`).
  - **Article Detail Layout (`NewsLayout`):** Full news article view paired with an `EditorsInsight` card grid.
- **News Feed Cards:** Displays article title, cover image, author avatar and formatted publication date (`YYYY-MM-DD`), fractional 5-star rating display (`StarRating`), total views, and a truncated preview linking to the full article.
- **Firebase Authentication & Protected Routes:**
  - Email and password **Registration** (including display name, validated `http://`/`https://` photo URL, and Terms & Conditions checkbox) and **Login** backed by Firebase Auth.
  - Full article pages (`/news/:id`) are protected by `PrivateRoute` — unauthenticated users are redirected to `/login` and safely returned to their target article after signing in.
  - Persistent authentication state via `onAuthStateChanged` and clean error handling without console credential leaks.
- **Custom Route Error Boundary:** Friendly fallback `ErrorPage` when a route or API request encounters an unexpected error.

---

## Tech Stack

- **Frontend Framework & Bundler:** React 18, Vite 8 (`@vitejs/plugin-react`)
- **Routing:** React Router v7 (`react-router-dom`)
- **UI & Components:** Bootstrap 5, React-Bootstrap 2, React Icons 5, `react-fast-marquee`, custom `StarRating` component
- **Authentication:** Firebase v13 (`firebase/auth`)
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
├── src/
│   ├── AuthProviders/
│   │   └── AuthProviders.jsx                 # Firebase Auth context & session state
│   ├── Firebase/
│   │   └── firebase.config.js                # Environment-driven Firebase initialization
│   ├── Layouts/
│   │   ├── LoginLayout.jsx                   # Layout for login, register, and terms pages
│   │   ├── Main.jsx                          # 3-column news portal layout
│   │   └── NewsLayout.jsx                    # Article detail layout
│   ├── Pages/
│   │   ├── Home/
│   │   │   ├── Category/Category.jsx         # Category news list page
│   │   │   └── NewsCard/NewsCard.jsx         # Article preview card
│   │   ├── Login/
│   │   │   ├── Login/Login.jsx               # Email/password login form
│   │   │   └── Register/Register.jsx         # Registration form with terms acceptance
│   │   ├── News/
│   │   │   ├── News.jsx                      # Protected full article view
│   │   │   └── EditorsInsight/               # Related highlights grid
│   │   └── Shared/                           # Header, NavigationBar, LeftNav, RightNav, QZone, Footer, StarRating, About, Career, Terms, ErrorPage
│   ├── Routes/
│   │   ├── PrivateRoute.jsx                  # Route guard for authenticated pages
│   │   └── Routes.jsx                        # React Router data router & loaders
│   ├── config/
│   │   └── api.js                            # Centralized REST API helpers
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
